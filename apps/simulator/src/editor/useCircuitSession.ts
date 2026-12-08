import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react"
import { core } from "./core"
import type { CircuitDocument, Command, Run, RunState } from "./core"
import { defaultSimulationSpeed, simulationPacing } from "./simulationSpeed"
import { simulationWorkerFactory } from "./simulationWorker"
import { splitLegacyProbes } from "./voltageProbes"
import { circuitEditingOptions } from "./circuitImport"

import { startWorkspace, rememberDraft, writeEntry } from "./circuitWorkspace"

const sheetScopePrefix = "\0sheet-scope:"
const scopePrefix = (path: string[]) => `${sheetScopePrefix}${JSON.stringify(path)}:`

export function scopeView<T extends { id: string }>(items: T[], path: string[]): T[] {
  if (!path.length) return items.filter(({ id }) => !id.startsWith(sheetScopePrefix))
  const prefix = scopePrefix(path)
  return items.filter(({ id }) => id.startsWith(prefix)).map(item => ({ ...item, id: item.id.slice(prefix.length) }))
}

export function useCircuitSession(
  initialDocument = core.document.empty(),
  autosave = true
) {
  const [workspace, setWorkspace] = useState(() =>
    autosave
      ? startWorkspace(initialDocument)
      : {
          id: crypto.randomUUID(),
          document: initialDocument,
        }
  )
  const [document, setDocument] = useState(() => {
    try {
      return core.editing.create(
        splitLegacyProbes(core.document.validate(workspace.document)),
        () => {},
        circuitEditingOptions
      ).document
    } catch {
      return core.editing.create(
        splitLegacyProbes(initialDocument),
        () => {},
        circuitEditingOptions
      ).document
    }
  })
  const [session] = useState(() =>
    core.editing.create(document, setDocument, circuitEditingOptions)
  )
  const [activeSheetPath, setActiveSheetPath] = useState<string[]>([])
  const [simulation, setSimulation] = useState<RunState>({ status: "loading" })
  const [simulationSpeed, setSimulationSpeed] = useState(defaultSimulationSpeed)
  const [scope] = useState(() =>
    core.signals.create({ capacity: 20000, historySpan: 0.2 })
  )
  // React's development profiler can describe typed arrays without diffing
  // every sample when a full history reaches the scope components.
  const [scopeData, setScopeData] = useState(() =>
    scope.window(0.002, { typed: true })
  )
  const scopeSpan = useRef(0.2)
  const [unresolvedTraces, setUnresolvedTraces] = useState<string[]>([])
  const [error, setError] = useState("")
  const [savedLocally, setSavedLocally] = useState<boolean | null>(null)
  const run = useRef<Run | null>(null)
  const scopeDocument = useRef<CircuitDocument | null>(null)
  const scopeProjection = useRef<ReturnType<typeof core.adapter.compile> | null>(null)
  const scopePath = useRef<string[] | null>(null)
  const configureScope = useEffectEvent((document: CircuitDocument, compiled: typeof scopeProjection.current) => {
    const channels = []
    const unresolved = []
    for (let depth = 0; depth <= activeSheetPath.length; depth++) {
      const path = activeSheetPath.slice(0, depth)
      const sheet = core.geometry.scopeChannels(document, compiled ?? undefined, path)
      const qualify = (id: string) => depth ? `${scopePrefix(path)}${id}` : id
      channels.push(...sheet.channels.map(channel => ({ ...channel, id: qualify(channel.id) })))
      unresolved.push(...sheet.unresolved.map(qualify))
    }
    scopeDocument.current = document
    scopeProjection.current = compiled
    scopePath.current = activeSheetPath
    setUnresolvedTraces(unresolved)
    const descriptors = scope.setChannels(channels.slice(0, 32), { preserveHistory: true })
    setScopeData(scope.window(scopeSpan.current, { typed: true }))
    return descriptors
  })
  useEffect(() => {
    let active = true
    let displayFrame: number | null = null
    let latestState: RunState | null = null
    let scopeDirty = false
    let previewReady = false
    let lastPreviewDisplay = -Infinity
    function display() {
      if (scopeDirty) {
        scopeDirty = false
        setScopeData(scope.window(scopeSpan.current, { typed: true }))
      }
      if (latestState) {
        setSimulation(latestState)
        latestState = null
      }
    }
    function scheduleDisplay() {
      if (!active || displayFrame !== null) return
      displayFrame = requestAnimationFrame((now) => {
        displayFrame = null
        if (!active) return
        // A preview has already presented the latest data for this display
        // interval. Keep acquiring samples and coalesce the next regular paint.
        if (latestState?.status === "running" && now - lastPreviewDisplay < 16)
          scheduleDisplay()
        else display()
      })
    }
    const coordinator = core.simulation.create({
      ...simulationPacing(defaultSimulationSpeed),
      autoBatchBudgetMs: 16,
      retainSampleBatches: false,
      workerFactory: simulationWorkerFactory(),
      onFrame: (frame, metadata) => {
        if (!active) return
        if (metadata?.preview) previewReady = true
        if (scope.append(frame)) scopeDirty = true
      },
      onState: (state) => {
        if (!active) return
        const samples = scope.count
        scope.followState(state)
        if (scope.count !== samples) scopeDirty = true
        // An automatic batch leaves the Running UI unchanged until it produces a frame.
        if (state.status === "stepping" && state.runRequested) return
        latestState = state
        if (previewReady) {
          previewReady = false
          if (displayFrame !== null) cancelAnimationFrame(displayFrame)
          displayFrame = null
          lastPreviewDisplay = performance.now()
          display()
        } else scheduleDisplay()
      },
    })
    run.current = coordinator
    return () => {
      active = false
      if (displayFrame !== null) cancelAnimationFrame(displayFrame)
      coordinator.dispose()
      run.current = null
    }
  }, [scope])
  useEffect(() => {
    const { batchSteps, intervalMs } = simulationPacing(simulationSpeed)
    run.current?.setRunPacing(batchSteps, intervalMs)
  }, [scope, simulationSpeed])
  useEffect(() => {
    let current = true
    const coordinator = run.current
    void coordinator
      ?.setDocument(document, {
        sampleChannelsFor: (compiled) => configureScope(document, compiled),
      })
      .then((result) => {
        if (
          current &&
          result.activated &&
          coordinator.getState().status === "paused"
        )
          return coordinator.step(1)
      })
      .catch(() => {
        /* Coordinator publishes diagnostics. */
      })
    return () => {
      current = false
    }
  }, [document, scope])
  useEffect(() => {
    // Navigation only changes which additional traces the worker samples.
    const saved = scopeDocument.current
    if (saved && scopePath.current !== activeSheetPath) {
      run.current?.setSampleChannels(configureScope(saved, scopeProjection.current))
    }
  }, [activeSheetPath])
  useEffect(() => {
    if (!autosave) return
    try {
      writeEntry("draft", {
        id: workspace.id,
        document,
        updated: Date.now(),
        revision: crypto.randomUUID(),
      })
      rememberDraft(workspace.id)
      setSavedLocally(true)
    } catch {
      setSavedLocally(false)
    }
  }, [autosave, document, workspace.id])
  const execute = useCallback(
    (command: Command) => {
      try {
        const result = session.execute(command)
        setError("")
        return result
      } catch (cause) {
        setError(String(cause))
      }
    },
    [session]
  )
  const setScopeTime = useCallback(
    (seconds: number) => {
      scopeSpan.current = seconds * 10
      scope.setHistorySpan(Math.max(0.2, scopeSpan.current))
      setScopeData(scope.window(scopeSpan.current, { typed: true }))
    },
    [scope]
  )
  const clearScope = useCallback(() => {
    scope.clear()
    setScopeData(scope.window(scopeSpan.current, { typed: true }))
  }, [scope])
  function openDocument(next: CircuitDocument) {
    const validated = splitLegacyProbes(core.document.validate(next))
    session.replace(validated)
    setWorkspace({ id: crypto.randomUUID(), document: validated })
  }
  return {
    openDocument,
    setActiveSheetPath,
    draftId: workspace.id,
    document,
    session,
    execute,
    simulation,
    simulationSpeed,
    setSimulationSpeed,
    run,
    error,
    savedLocally,
    scopeData,
    unresolvedTraces,
    setScopeTime,
    clearScope,
  }
}
