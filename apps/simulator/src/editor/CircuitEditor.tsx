import { RecoveryDialog, OpenLinkDialog } from "./RecoveryDialog"
import { EditorDialog } from "./EditorDialog"
import { circuitLink, readCircuitLink } from "./circuitWorkspace"
import { readFalstadCircuitLink } from "./falstadLink"
import { commitFalstadImport, importDiagnosticText, prepareFalstadImport } from "./circuitImport"
import type { ImportDiagnostic } from "./circuitImport"
import { FalstadImportDialog } from "./FalstadImportDialog"
import { SimulationSettings } from "./SimulationSettings"
import { SubcircuitPinLayoutDialog } from "./SubcircuitPinLayoutDialog"
import { SubcircuitModelSwitchDialog } from "./SubcircuitModelSwitchDialog"
import { inspectionComponentNames, SubcircuitInspector } from "./SubcircuitInspector"
import { defaultScopeLayout } from "./scopeLayout"
import { createScopeViewport } from "./scopeViewport"
import { DrawingProperties } from "./DrawingProperties"
import { ProbeProperties } from "./ProbeProperties"
import { BusWireInspector } from "./BusWireInspector"
import { TraceProperties } from "./TraceProperties"
import { ScopeWorkspace } from "./ScopeWorkspace"
import type { TracePatch } from "./ScopeContextMenu"
import { scopeWindow } from "./scopeDisplay"
import type { ScopeRendering } from "./scopeDisplay"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { core } from "./core"
import type { CircuitDocument, Component, Entity, InspectionTarget, ScopeMeasurement, SubcircuitModel, SubcircuitPinLayout, Target } from "./core"
import { useCircuitSession } from "./useCircuitSession"
import {
  defaultSimulationSpeed,
  maxSimulationSpeed,
  snapSimulationSpeed,
} from "./simulationSpeed"
import { CircuitSheet } from "./CircuitSheet"
import { ComponentProperties } from "./ComponentProperties"
import { ComponentSliderPanel } from "./ComponentSliderPanel"
import { SliderResponsePanel } from "./SliderResponsePanel"
import { BodePanel } from "./BodePanel"
import { SliderResponseDock } from "./SliderResponseDock"
import type { SliderItem } from "./SliderList"
import { PropertySliderDialog } from "./PropertySliders"
import { componentSliderItems } from "./componentSliderItems"
import type { PropertySlider } from "./PropertySliders"
import {
  componentSliders,
  applySliderChanges,
  applySliderSetting,
  hasSlider,
  sliderChanges,
} from "./componentSliders"
import type { SliderAdjustment } from "./componentSliders"
import { captureCsv, captureWav, normalizedAudio } from "./capture"
const examples = new Map(
  Object.values(
    import.meta.glob<CircuitDocument>(
      "../../../../docs/new-simulator/examples/*.json",
      { eager: true, import: "default" }
    )
  ).map((document) => [document.title, document])
)
const exampleNames = [...examples.keys()].sort((a, b) => a.localeCompare(b))
const scopeRenderingKey = "circuit-editor.scope-rendering.v1"
const emptyPropertySliders: PropertySlider[] = []
let falstadExamples: Record<string, CircuitDocument> | undefined

type PendingAdjustment = {
  id: string
  value: number
  document: CircuitDocument
  item: SliderItem
  changes: SliderAdjustment[]
}

function nextProbeName(
  probes: CircuitDocument["probes"],
  base: string,
  exclude?: string
) {
  const names = new Set(
    probes
      .filter(({ id }) => id !== exclude)
      .map((probe) => probe.label || "Wire")
  )
  if (!names.has(base)) return base
  let number = 2
  while (names.has(`${base} ${number}`)) number++
  return `${base} ${number}`
}

function nextTraceName(
  probes: CircuitDocument["probes"],
  base: string,
  exclude?: string
) {
  return nextProbeName(
    probes.filter(({ scope }) => scope !== false),
    base,
    exclude
  )
}

type CircuitEditorProps = {
  initialDocument?: CircuitDocument
  autosave?: boolean
}

export function CircuitEditor(props: CircuitEditorProps) {
  const [clipboard, setClipboard] = useState<CircuitDocument | null>(null)
  return <CircuitEditorSession {...props} clipboard={clipboard} onCopy={setClipboard} />
}

function CircuitEditorSession({
  initialDocument,
  autosave = true,
  clipboard,
  onCopy,
  subcircuit,
}: CircuitEditorProps & {
  clipboard: CircuitDocument | null
  onCopy: (fragment: CircuitDocument) => void
  subcircuit?: {
    path: string[]
    apply: (document: CircuitDocument) => void
    label: string
    alternate?: { label: string; apply: (document: CircuitDocument) => void }
    pinLayout?: { model: SubcircuitModel; apply: (layout: SubcircuitPinLayout) => void }
    switchModel?: { models: SubcircuitModel[]; modelId?: string; apply: (modelId: string) => void }
    logicVoltage?: { value?: number; apply: (value: number | undefined) => void }
    close: () => void
  }
}) {
  const editor = useCircuitSession(initialDocument, autosave)
  const [recoveryOpen, setRecoveryOpen] = useState(false)
  const [pinLayoutOpen, setPinLayoutOpen] = useState(false)
  const [switchModelOpen, setSwitchModelOpen] = useState(false)
  const [logicVoltageOpen, setLogicVoltageOpen] = useState(false)
  const [openLink, setOpenLink] = useState(false)
  const [projectError, setProjectError] = useState("")
  const [shareLink, setShareLink] = useState("")
  const linkLoaded = useRef(false)
  useEffect(() => {
    if (linkLoaded.current || subcircuit) return
    linkLoaded.current = true
    const request = documentRequest.current
    void readCircuitLink(location.hash)
      .then((document) => {
        if (document && request === documentRequest.current) {
          replaceDocument(document, "Opened shared circuit")
          history.replaceState(null, "", location.pathname + location.search)
        }
      })
      .catch((cause) =>
        setProjectError(`Could not open shared circuit: ${String(cause)}`)
      )
  }, [])
  async function shareProject() {
    try {
      setShareLink(await circuitLink(editor.document))
    } catch (cause) {
      setProjectError(`Could not create link: ${String(cause)}`)
    }
  }
  const [selection, setSelection] = useState<Entity[]>([])
  const [inspectionPath, setInspectionPath] = useState<string[]>([])
  const inspection = useMemo(() => {
    if (!inspectionPath.length) return null
    const sheet = core.geometry.subcircuitSheet(editor.document, inspectionPath)
    if (!sheet) return null
    let parent = editor.document
    const crumbs = sheet.instances.map(instance => {
      const label = inspectionComponentNames(parent).get(instance.id) ?? instance.id
      parent = core.document.subcircuitParameters(parent, instance).circuit
      return label
    })
    return { sheet, crumbs }
  }, [editor.document, inspectionPath])
  const selectedInstance = !inspection && selection.length === 1 && selection[0].kind === "component"
    ? editor.document.electrical.components.find(({ id, kind }) => id === selection[0].id && kind === "subcircuit")
    : undefined
  const missingTraceIds = new Set(editor.unresolvedTraces)
  const missingInspectionTraces = editor.document.probes.filter(probe => (probe.hierarchy || probe.busBit) && missingTraceIds.has(probe.id))
  const [busWireId, setBusWireId] = useState<string | null>(null)
  const selectedWireId = !inspection && selection.length === 1 && selection[0].kind === "wire" ? selection[0].id : null
  const [tool, setTool] = useState("select")
  const [importFalstad, setImportFalstad] = useState<"circuit" | "models" | null>(null)
  const [importWarnings, setImportWarnings] = useState<ImportDiagnostic[]>([])
  const [simulationSettingsOpen, setSimulationSettingsOpen] = useState(false)
  const [gridMode, setGridMode] = useState<"dots" | "lines" | "off">("dots")
  const [scopeViewport] = useState(createScopeViewport)
  const [scopeRendering, setScopeRendering] = useState<ScopeRendering>(() => {
    try {
      return localStorage.getItem(scopeRenderingKey) === "smooth"
        ? "smooth"
        : "stepped"
    } catch {
      return "stepped"
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(scopeRenderingKey, scopeRendering)
    } catch {
      // Keep the preference for this session if storage is unavailable.
    }
  }, [scopeRendering])
  const scopeOpen = editor.document.layout.scopes?.open ?? false
  function setScopeOpen(change: boolean | ((open: boolean) => boolean)) {
    editor.session.transaction("Scope panel", (draft) => {
      const scopes = (draft.layout.scopes ||= defaultScopeLayout())
      scopes.open = typeof change === "function" ? change(scopes.open) : change
    })
  }
  const saveScopeLayout = useCallback(
    (
      layout: Omit<
        NonNullable<CircuitDocument["layout"]["scopes"]>,
        "version" | "open"
      >
    ) => {
      editor.session.transaction("Scope layout", (draft) => {
        draft.layout.scopes = {
          ...layout,
          version: 1,
          open: draft.layout.scopes?.open ?? false,
        }
      })
    },
    [editor.session]
  )
  const [scopePropertiesSpan, setScopePropertiesSpan] = useState(0.002)
  const [scopeCursor, setScopeCursor] = useState<number | null>(null)
  const clearScopeCursor = useCallback(() => setScopeCursor(null), [])
  const [hoveredTrace, setHoveredTrace] = useState<string | null>(null)
  const [scopePropertiesScale, setScopePropertiesScale] = useState<number>()
  const changeTraceSettings = useCallback(
    (id: string, patch: TracePatch) =>
      editor.session.transaction("Scope trace settings", (draft) => {
        const trace = draft.probes.find((probe) => probe.id === id)
        if (trace) Object.assign(trace, patch)
      }),
    [editor.session]
  )
  const [fitRequest, setFitRequest] = useState(0)
  const [editing, setEditing] = useState<
    Entity | { kind: "trace"; id: string } | null
  >(null)
  const [subcircuitTarget, setSubcircuitTarget] = useState<{
    kind: "instance" | "model"
    id: string
  } | null>(null)
  const [editingPropertySlider, setEditingPropertySlider] = useState<
    PropertySlider | undefined
  >(undefined)
  const [sliderComponentId, setSliderComponentId] = useState<string | null>(
    null
  )
  const [analysis, setAnalysis] = useState<
    | { kind: "slider"; documentId: string; item: SliderItem }
    | { kind: "bode"; documentId: string }
    | null
  >(null)
  const [propertySlidersByDocument, setPropertySlidersByDocument] = useState<
    Record<string, PropertySlider[]>
  >(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("circuit-editor.property-sliders.v1") ?? "{}"
      )
      if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {}
      return Object.fromEntries(
        Object.entries(saved).map(([id, entries]) => [
          id,
          Array.isArray(entries)
            ? entries.filter(
                (entry) =>
                  entry &&
                  typeof entry.id === "string" &&
                  typeof entry.componentId === "string" &&
                  typeof entry.field === "string" &&
                  typeof entry.label === "string" &&
                  [entry.min, entry.max, entry.step].every(
                    (value) =>
                      typeof value === "number" && Number.isFinite(value)
                  ) &&
                  entry.min < entry.max &&
                  entry.step > 0 &&
                  (entry.logarithmic === undefined ||
                    entry.logarithmic === false ||
                    (entry.logarithmic === true && entry.min > 0))
              )
            : [],
        ])
      )
    } catch {
      return {}
    }
  })
  const savedPropertySliders = editor.document.layout.propertySliders
  const propertySliders =
    savedPropertySliders ??
    propertySlidersByDocument[editor.document.id] ??
    emptyPropertySliders
  function updatePropertySliders(
    update: PropertySlider[] | ((current: PropertySlider[]) => PropertySlider[])
  ) {
    if (savedPropertySliders) {
      editor.session.transaction("Edit property sliders", (draft) => {
        draft.layout.propertySliders =
          typeof update === "function" ? update(savedPropertySliders) : update
      })
      return
    }
    setPropertySlidersByDocument((current) => {
      const sliders =
        typeof update === "function"
          ? update(current[editor.document.id] ?? [])
          : update
      const next = { ...current, [editor.document.id]: sliders }
      if (autosave) {
        try {
          localStorage.setItem(
            "circuit-editor.property-sliders.v1",
            JSON.stringify(next)
          )
        } catch {
          /* Keep controls available in this session. */
        }
      }
      return next
    })
  }
  const sliderComponent = editor.document.electrical.components.find(
    ({ id }) => id === sliderComponentId
  )
  const [sliderPanel, setSliderPanel] = useState<"manual" | "placement" | null>(
    null
  )
  const sliderItems = useMemo(
    () =>
      componentSliderItems(
        editor.document.electrical.components,
        propertySliders
      ),
    [editor.document.electrical.components, propertySliders]
  )
  const sliderPanelRequired = sliderItems.length > 0
  const sliderPanelOpen = sliderPanelRequired || sliderPanel !== null
  const [sliderAdjustment, setSliderAdjustment] =
    useState<PendingAdjustment | null>(null)
  const pendingSlider = useRef<PendingAdjustment | null>(null)
  const sliderPreviewFrame = useRef<number | null>(null)
  const sliderPreviewInFlight = useRef(false)
  const workspace = useRef<HTMLDivElement>(null)
  const [, setNotice] = useState("Ready")
  const fileInput = useRef<HTMLInputElement>(null)
  const documentRequest = useRef(0)
  const frame = core.simulation.presentationFrame(editor.simulation)
  const busWires = useMemo(() => {
    const document = editor.document
    if (!selectedWireId && !busWireId) return null
    const { widths } = core.geometry.busConnections(document)
    return new Map([selectedWireId, busWireId].flatMap(id => {
      const wire = id && document.electrical.wires.find(item => item.id === id)
      if (!id || !wire) return []
      return [[id, {
        width: widths.get(core.geometry.referenceKey(wire.from)),
        terminal: core.geometry.busWireTerminal(document, id),
      }] as const]
    }))
  }, [editor.document, selectedWireId, busWireId])
  function busReading(id: string | null) {
    const info = id ? busWires?.get(id) : undefined
    const terminal = info?.terminal
    const voltages = terminal ? frame?.busVoltages?.[terminal.componentId]?.[terminal.pinId] : undefined
    return { width: info?.width ?? voltages?.length ?? 0, voltages }
  }

  useEffect(() => {
    const { electrical, probes } = editor.document
    const ids = {
      component: new Set(electrical.components.map(({ id }) => id)),
      junction: new Set(electrical.junctions.map(({ id }) => id)),
      wire: new Set(electrical.wires.map(({ id }) => id)),
      probe: new Set(probes.map(({ id }) => id)),
      drawing: new Set(
        (editor.document.layout.drawings ?? []).map(({ id }) => id)
      ),
    }
    setSelection((current) => {
      const valid = current.filter(({ kind, id }) => ids[kind].has(id))
      return valid.length === current.length ? current : valid
    })
    if (
      pendingSlider.current &&
      pendingSlider.current.document !== editor.document
    ) {
      pendingSlider.current = null
      setSliderAdjustment(null)
    }
  }, [editor.document])
  useEffect(
    () => () => {
      pendingSlider.current = null
      if (sliderPreviewFrame.current !== null) {
        cancelAnimationFrame(sliderPreviewFrame.current)
        sliderPreviewFrame.current = null
      }
    },
    []
  )
  const editingComponent =
    editing?.kind === "component"
      ? editor.document.electrical.components.find(
          ({ id }) => id === editing.id
        )
      : undefined
  const editingDrawing =
    editing?.kind === "drawing"
      ? editor.document.layout.drawings?.find((item) => item.id === editing.id)
      : undefined
  const editingProbe =
    editing?.kind === "probe"
      ? editor.document.probes.find(({ id }) => id === editing.id)
      : undefined
  const probeDisplay = editingProbe
    ? editor.document.layout.probes?.[editingProbe.id]
    : undefined
  const editingTrace =
    editing?.kind === "trace"
      ? editor.document.probes.find(
          ({ id, scope }) => id === editing.id && scope !== false
        )
      : undefined
  const activeSliderAdjustment =
    sliderAdjustment?.document === editor.document ? sliderAdjustment : null

  function beginEdit(entity: Entity) {
    cancelSliderAdjustment()
    if (entity.kind === "component" && editor.document.electrical.components.some(
      ({ id, kind }) => id === entity.id && kind === "subcircuit"
    )) {
      void editor.run.current?.pause()
      setSubcircuitTarget({ kind: "instance", id: entity.id })
      return
    }
    setEditing(entity)
    setSelection([entity])
  }
  function inspectInstance(id: string) {
    setInspectionPath([id])
  }
  function plotInternalSignal(kind: "voltage" | "current", target: InspectionTarget, label: string) {
    if (!inspection) return
    if (editor.scopeData.channels.length >= 32) {
      setProjectError("The oscilloscope supports 32 live traces. Remove a trace before adding another.")
      return
    }
    const document = inspection.sheet.document
    let hierarchy = { path: inspectionPath, sheetId: document.id, target }
    if (target.kind === "pin") {
      const child = document.electrical.components.find(component => component.id === target.componentId && component.kind === "subcircuit")
      if (child) {
        const { ports, circuit } = core.document.subcircuitParameters(document, child)
        const port = ports[Number(target.pinId.slice(1))]
        if (!port) return
        // Anchor a symbol pin to the child's terminal ID so edits that reorder
        // the interface cannot silently move a saved trace to another net.
        hierarchy = { path: [...inspectionPath, child.id], sheetId: circuit.id, target: { kind: "pin", componentId: port.terminal, pinId: "in" } }
      }
    }
    const existing = editor.document.probes.some(probe => probe.kind === kind && JSON.stringify(probe.hierarchy) === JSON.stringify(hierarchy))
    if (existing) {
      if (!scopeOpen) setScopeOpen(true)
      return
    }
    editor.session.transaction("Add internal scope trace", (draft) => {
      const name = nextTraceName(draft.probes, [...inspection.crumbs, label].join(" / "))
      draft.probes.push({ id: crypto.randomUUID(), kind, label: name, hierarchy })
      const scopes = (draft.layout.scopes ||= defaultScopeLayout())
      scopes.open = true
    })
  }
  function closeProperties() {
    setEditing(null)
  }
  function applyEdit(parameters: Component["parameters"]) {
    editor.session.transaction("Edit component", (draft) => {
      const component = draft.electrical.components.find(
        (item) => item.id === editingComponent?.id
      )
      if (!component) throw new Error("Component no longer exists")
      core.editing.replaceParameters(draft, component.id, parameters)
    })
    closeProperties()
    setNotice("Component updated")
  }
  function toggleComponent(id: string) {
    editor.session.transaction("Toggle component", (draft) => {
      const component = draft.electrical.components.find(
        (item) => item.id === id
      )
      if (!component) return
      const p = component.parameters as Record<string, any>
      if (core.catalog.switchKind(component.kind))
        core.editing.toggleSwitches(draft, id)
      else if (component.kind === "logicInput")
        p.state = (p.state + 1) % (p.mode === "ternary" ? 3 : 2)
      else if (component.kind === "busInput")
        p.value = (p.value + 1) % 2 ** p.bits
    })
  }
  function pressComponent(id: string) {
    const pressed = core.editing.momentaryDocument(editor.document, id)
    void editor.run.current
      ?.setDocument(pressed)
      .catch((cause) => setNotice(String(cause)))
  }
  function releaseComponent(id: string) {
    const component = editor.document.electrical.components.find(
      (c) => c.id === id
    )
    const positions = component ? core.catalog.switchPositionCount(component) : 2
    if (positions > 2)
      editor.session.transaction("Release momentary control", (draft) => {
        const part = draft.electrical.components.find((c) => c.id === id)
        if (part?.kind === "logicInput")
          part.parameters.state = (Number(part.parameters.state) + 2) % positions
        else {
          core.editing.toggleSwitches(draft, id)
          core.editing.toggleSwitches(draft, id)
        }
      })
    void editor.run.current
      ?.setDocument(editor.session.document)
      .catch((cause) => setNotice(String(cause)))
  }
  function clearSliderAdjustment() {
    pendingSlider.current = null
    editor.run.current?.requestPreview(null)
    setSliderAdjustment(null)
    if (sliderPreviewFrame.current !== null) {
      cancelAnimationFrame(sliderPreviewFrame.current)
      sliderPreviewFrame.current = null
    }
  }
  function cancelSliderAdjustment() {
    if (pendingSlider.current) {
      clearSliderAdjustment()
      void editor.run.current
        ?.setDocument(editor.session.document)
        .catch((cause) => setNotice(String(cause)))
    }
  }
  function setSliderPanelVisibility(open: boolean) {
    if (!open && sliderPanelRequired) return
    if (!open) {
      cancelSliderAdjustment()
      if (document.activeElement?.closest("[data-component-slider-panel]"))
        workspace.current
          ?.querySelector<SVGSVGElement>("svg[tabindex]")
          ?.focus()
    }
    setSliderPanel(open ? "manual" : null)
  }
  function previewSlider(item: SliderItem, value: number) {
    const pending = pendingSlider.current
    if (
      pending &&
      (pending.id !== item.id || pending.document !== editor.document)
    )
      return
    pendingSlider.current = {
      document: editor.document,
      id: item.id,
      item,
      value,
      changes: sliderChanges(editor.document, item, value),
    }
    scheduleSliderPreview()
  }
  function scheduleSliderPreview() {
    if (sliderPreviewFrame.current === null) {
      sliderPreviewFrame.current = requestAnimationFrame(() => {
        sliderPreviewFrame.current = null
        setSliderAdjustment(pendingSlider.current)
      })
    }
    const pending = pendingSlider.current
    const coordinator = editor.run.current
    if (!pending || !coordinator || sliderPreviewInFlight.current) return
    // The solver owns input coalescing at the batch boundary. The sheet's
    // preview can paint independently, without holding the latest value up.
    coordinator.requestPreview(() => {
      const latest = pendingSlider.current
      if (!latest || latest.document !== pending.document) return
      const targets = new Set(latest.changes.map(({ id }) => id))
      const preview = {
        ...latest.document,
        electrical: {
          ...latest.document.electrical,
          components: latest.document.electrical.components.map(component => targets.has(component.id)
            ? { ...component, parameters: structuredClone(component.parameters) }
            : component),
        },
      }
      applySliderChanges(preview, latest.changes)
      sliderPreviewInFlight.current = true
      void coordinator
        .setDocument(preview, { preview: true })
        .catch((cause) => setNotice(String(cause)))
        .finally(() => {
          sliderPreviewInFlight.current = false
          if (pendingSlider.current && pendingSlider.current !== latest)
            scheduleSliderPreview()
        })
    })
  }
  function commitSlider(id: string, value: number) {
    const pending = pendingSlider.current
    if (!pending || pending.id !== id) return
    clearSliderAdjustment()
    if (pending.document !== editor.document) return
    const { item } = pending
    const config = item.config
    const historyLabel =
      !config && hasSlider(item.component)
        ? componentSliders[item.component.kind].historyLabel
        : `Adjust ${config?.linked ? item.label : item.field}`
    try {
      const changed = editor.session.transaction(historyLabel, (draft) => {
        applySliderSetting(draft, item, value)
      })
      if (changed) return
    } catch (cause) {
      setNotice(String(cause))
    }
    void editor.run.current
      ?.setDocument(editor.session.document)
      .catch((cause) => setNotice(String(cause)))
  }
  function addProbe(target: Target) {
    const id = editor.session.addProbe(
      target,
      nextProbeName(
        editor.document.probes.filter(({ scope }) => scope === false),
        "Wire"
      )
    )
    setSelection([{ kind: "probe", id }])
  }
  function plotVoltage(
    target: Target,
    name = "Wire",
    negative?: Target,
    sourceProbeId?: string
  ) {
    if (target.kind === "point") return
    editor.session.addScopeVoltage(
      target,
      nextTraceName(editor.document.probes, name),
      negative,
      sourceProbeId
    )
    setScopeOpen(true)
  }
  function plotProbe(id: string) {
    const probe = editor.document.probes.find((item) => item.id === id)
    if (probe?.kind === "voltage" && probe.positive)
      plotVoltage(
        probe.positive,
        probe.label || "Wire",
        probe.reference === "ground" ? undefined : probe.negative,
        id
      )
  }
  function plotMeasurement(
    target: { kind: ScopeMeasurement; componentId?: string; pinId?: string; wireId?: string },
    label: string
  ) {
    editor.session.transaction("Add scope trace", (draft) => {
      draft.probes.push({ ...target, id: crypto.randomUUID(), label: nextTraceName(draft.probes, label) })
    })
    setScopeOpen(true)
  }
  function plotWireCurrent(wireId: string) {
    const target = core.geometry.wireCurrentTarget(editor.document, wireId)
    if (!target) {
      setNotice("Wire current needs an unambiguous scalar branch")
      return
    }
    plotMeasurement({ kind: "current", wireId }, "Wire current")
  }
  function plotBusBit(wireId: string, bit: number) {
    const { width } = busReading(wireId)
    if (width <= 1 || bit >= width || editor.scopeData.channels.length >= 32) return
    editor.session.transaction("Add bus bit to scope", (draft) => {
      if (draft.probes.some(probe => probe.busBit?.wireId === wireId && probe.busBit.bit === bit)) return
      draft.probes.push({
        id: crypto.randomUUID(), kind: "voltage", busBit: { wireId, bit },
        label: nextTraceName(draft.probes, `Bus bit ${bit}`),
      })
      ;(draft.layout.scopes ??= defaultScopeLayout()).open = true
    })
  }
  function plotComponent(componentId: string, pin?: string, measurement: "voltage" | ScopeMeasurement = "voltage") {
    const component = editor.document.electrical.components.find(
      ({ id }) => id === componentId
    )
    if (!component) return
    if (measurement !== "voltage") {
      const name = core.catalog.definitions[component.kind].name
      plotMeasurement({ kind: measurement, componentId, ...(pin ? { pinId: pin } : {}) },
        `${name}${pin ? ` ${pin}` : ""} ${measurement}`)
      return
    }
    const pins = Object.keys(core.catalog.componentPins(component))
    const positive = pin ?? pins[0]
    if (!positive) return
    const negative = pin ? undefined : pins[1]
    plotVoltage(
      { kind: "pin", componentId, pinId: positive },
      `${core.catalog.definitions[component.kind].name} ${positive}${negative ? ` − ${negative}` : ""}`,
      negative ? { kind: "pin", componentId, pinId: negative } : undefined
    )
  }
  function plotMeter(componentId: string) {
    const component = editor.document.electrical.components.find(
      (item) => item.id === componentId
    )
    if (!component) return
    const id = crypto.randomUUID()
    editor.session.transaction("Plot meter", (draft) => {
      const item = draft.electrical.components.find(
        (candidate) => candidate.id === componentId
      )
      if (!item) return
      const label = nextTraceName(
        draft.probes,
        core.catalog.definitions[item.kind].name
      )
      draft.probes.push(
        item.kind === "voltmeter"
          ? {
              id,
              kind: "voltage",
              label,
              positive: { kind: "pin", componentId, pinId: "a" },
              negative: { kind: "pin", componentId, pinId: "b" },
              reference: "pins",
            }
          : {
              id,
              kind: "voltage",
              label,
              positive: { kind: "pin", componentId, pinId: "in" },
              reference: "ground",
            }
      )
      ;(draft.layout.probes ||= {})[id] = { x: 0, y: -32 }
    })
    setSelection([{ kind: "probe", id }])
    setScopeOpen(true)
  }
  function renameCircuit(title: string) {
    if (title === editor.document.title) return
    editor.session.transaction("Rename circuit", (draft) => {
      draft.title = title
    })
  }
  function saveDocument() {
    const document = editor.session.document
    const data = JSON.stringify(document, null, 2) + "\n"
    const name = document.title.replace(/[^\w -]/g, "").trim() || "circuit"
    download(data, `${name}.json`, "application/json")
    setNotice("Circuit saved")
  }
  function download(data: BlobPart, name: string, type: string) {
    const url = URL.createObjectURL(new Blob([data], { type }))
    const anchor = window.document.createElement("a")
    anchor.href = url
    anchor.download = name
    anchor.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  async function downloadVoltageCapture(id: string, name: string) {
    const capture = await editor.run.current?.readCapture(id)
    if (!capture)
      throw new Error("Run the circuit to capture voltage data first")
    download(captureCsv(capture), `${name}.csv`, "text/csv")
  }
  async function downloadAudioCapture(id: string, name: string) {
    const capture = await editor.run.current?.readCapture(id)
    if (!capture) throw new Error("Run the circuit to capture audio first")
    download(captureWav(capture), `${name}.wav`, "audio/wav")
  }
  async function playAudioCapture(id: string) {
    const audio = new AudioContext()
    try {
      await audio.resume()
      const capture = await editor.run.current?.readCapture(id)
      if (!capture?.values.length)
        throw new Error("Run the circuit to capture audio first")
      const buffer = audio.createBuffer(
        1,
        capture.values.length,
        Math.round(1 / capture.timeStep)
      )
      buffer.copyToChannel(normalizedAudio(capture.values), 0)
      const source = audio.createBufferSource()
      source.buffer = buffer
      source.connect(audio.destination)
      source.onended = () => void audio.close()
      source.start()
    } catch (cause) {
      await audio.close()
      throw cause
    }
  }
  function componentActions(component: Component) {
    const { id, kind } = component
    if (hasSlider(component))
      return [
        {
          label: "Open sliders",
          run: () => {
            closeProperties()
            setSliderPanelVisibility(true)
          },
        },
      ]
    if (kind === "audioOutput")
      return [
        { label: "Play captured audio", run: () => playAudioCapture(id) },
        {
          label: "Download samples · CSV",
          run: () => downloadVoltageCapture(id, "audio-capture"),
        },
        {
          label: "Download audio · WAV",
          run: () => downloadAudioCapture(id, "audio-capture"),
        },
      ]
    if (kind === "dataExport")
      return [
        {
          label: "Download voltage data · CSV",
          run: () => downloadVoltageCapture(id, "voltage-data"),
        },
      ]
    if (kind === "voltmeter" || kind === "testPoint")
      return [
        {
          label: "Plot in oscilloscope",
          run: () => {
            plotMeter(id)
            closeProperties()
          },
        },
      ]
    return []
  }
  async function openFile(file?: File) {
    if (!file) return
    const request = ++documentRequest.current
    try {
      const content = await file.text()
      if (request !== documentRequest.current) return
      if (content.trimStart().startsWith("{")) {
        replaceDocument(
          JSON.parse(content) as CircuitDocument,
          `Opened ${file.name}`
        )
      } else {
        const result = prepareFalstadImport(content, {
          id: crypto.randomUUID(),
          title: file.name.replace(/\.[^.]+$/, ""),
        })
        openFalstadCircuit(result, `Imported ${file.name}`)
      }
    } catch (cause) {
      if (request === documentRequest.current) {
        setProjectError(`Could not open circuit: ${String(cause)}`)
      }
    }
  }
  function openFalstadCircuit(result: ReturnType<typeof prepareFalstadImport>, message: string) {
    commitFalstadImport(result, document => replaceDocument(document, message))
    setImportWarnings(result.diagnostics.filter(({ severity }) => severity === "warning"))
  }
  function replaceDocument(document: CircuitDocument, message: string) {
    editor.openDocument(document)
    setBusWireId(null)
    setImportWarnings([])
    setInspectionPath([])
    setAnalysis(null)
    setRecoveryOpen(false)
    setSelection([])
    closeProperties()
    if (pendingSlider.current) cancelSliderAdjustment()
    setTool("select")
    setFitRequest((value) => value + 1)
    setNotice(message)
  }
  function newDocument() {
    documentRequest.current++
    replaceDocument(core.document.empty(), "New circuit")
  }
  function loadExample(name: string) {
    const example = examples.get(name)
    if (!example) return
    openExample(example)
  }
  function openExample(example: CircuitDocument) {
    documentRequest.current++
    replaceDocument(example, `Loaded ${example.title}`)
  }
  async function loadFalstadExample(file: string, title: string, scopeWarning?: boolean) {
    const request = ++documentRequest.current
    try {
      falstadExamples ??= JSON.parse(
        (await import("./menu/falstad-examples.json?raw")).default
      )
      if (request !== documentRequest.current) return
      const example = falstadExamples?.[file]
      if (!example) throw new Error("Missing example document")
      const notice = scopeWarning
        ? `Loaded ${title}. Some Falstad scope settings are unavailable.`
        : `Loaded ${title}`
      replaceDocument({ ...example, title }, notice)
    } catch (cause) {
      if (request === documentRequest.current) {
        setProjectError(`Could not open example: ${String(cause)}`)
      }
    }
  }
  const title = editor.document.title
  const error = editor.simulation.error?.message || editor.error
  const instance = subcircuitTarget?.kind === "instance"
    ? editor.document.electrical.components.find(({ id }) => id === subcircuitTarget.id)
    : undefined
  const modelId = subcircuitTarget?.kind === "model" ? subcircuitTarget.id : instance?.parameters.modelId
  const model = editor.document.subcircuitModels?.find(({ id }) => id === modelId)
  const parameters = model?.parameters ?? (instance && core.document.subcircuitParameters(editor.document, instance))
  if (subcircuitTarget && parameters) {
    const close = () => setSubcircuitTarget(null)
    function editInstance(circuit: CircuitDocument) {
      if (!instance) throw new Error("Subcircuit no longer exists")
      editor.session.execute({ type: "editSubcircuitInstance", componentId: instance.id, circuit })
      close()
    }
    return (
      <CircuitEditorSession
        key={`${subcircuitTarget.kind}:${subcircuitTarget.id}`}
        initialDocument={parameters.circuit}
        autosave={false}
        clipboard={clipboard}
        onCopy={onCopy}
        subcircuit={{
          path: [...(subcircuit?.path ?? [title]), parameters.circuit.title],
          label: model ? "Save shared model" : "Apply subcircuit edits",
          apply: model ? (circuit) => {
            editor.session.execute({ type: "editSubcircuitModel", modelId: model.id, circuit })
            close()
          } : editInstance,
          alternate: instance && (model ? {
            label: "Apply to this instance only",
            apply: editInstance,
          } : {
            label: "Save as shared model",
            apply: (circuit) => {
              editor.session.execute({ type: "defineSubcircuit", parameters: { ...parameters, circuit }, componentId: instance.id })
              close()
            },
          }),
          pinLayout: model && {
            model,
            apply: (layout) => {
              editor.session.execute({ type: "editSubcircuitPinLayout", modelId: model.id, layout })
            },
          },
          switchModel: instance && (editor.document.subcircuitModels?.length ?? 0) > 0 ? {
            models: editor.document.subcircuitModels ?? [],
            modelId: typeof instance.parameters.modelId === "string" ? instance.parameters.modelId : undefined,
            apply: (nextModelId) => {
              editor.session.execute({ type: "switchSubcircuitModel", componentId: instance.id, modelId: nextModelId })
              close()
            },
          } : undefined,
          logicVoltage: instance && {
            value: typeof instance.parameters.highVoltage === "number" ? instance.parameters.highVoltage : undefined,
            apply: (value) => {
              editor.session.execute({ type: "setSubcircuitLogicVoltage", componentId: instance.id, highVoltage: value })
            },
          },
          close,
        }}
      />
    )
  }

  return (
    <section
      className="flex min-h-0 flex-1 flex-col"
      aria-label="Circuit editor"
    >
      {pinLayoutOpen && subcircuit?.pinLayout && (
        <SubcircuitPinLayoutDialog
          model={subcircuit.pinLayout.model}
          onApply={subcircuit.pinLayout.apply}
          onClose={() => setPinLayoutOpen(false)}
        />
      )}
      {switchModelOpen && subcircuit?.switchModel && (
        <SubcircuitModelSwitchDialog
          models={subcircuit.switchModel.models}
          currentModelId={subcircuit.switchModel.modelId}
          onSwitch={subcircuit.switchModel.apply}
          onClose={() => setSwitchModelOpen(false)}
        />
      )}
      {logicVoltageOpen && subcircuit?.logicVoltage && (
        <EditorDialog title="Instance logic voltage" onClose={() => setLogicVoltageOpen(false)}>
          <form className="grid gap-3" onSubmit={(event) => {
            event.preventDefault()
            const raw = new FormData(event.currentTarget).get("voltage")
            const value = raw ? Number(raw) : undefined
            if (value !== undefined && (!Number.isFinite(value) || value <= 0)) {
              event.currentTarget.querySelector<HTMLInputElement>("input")?.setCustomValidity("Enter a positive voltage or leave this field blank.")
              event.currentTarget.reportValidity()
              return
            }
            subcircuit.logicVoltage?.apply(value)
            setLogicVoltageOpen(false)
          }}>
            <label className="grid gap-1 text-sm">
              High logic voltage · V
              <Input type="number" step="any" name="voltage" defaultValue={subcircuit.logicVoltage.value}
                placeholder="Use model values" onInput={(event) => event.currentTarget.setCustomValidity("")} data-primary />
            </label>
            <Button type="submit" className="justify-self-end">Apply</Button>
          </form>
        </EditorDialog>
      )}
      {recoveryOpen && (
        <RecoveryDialog
          draftId={editor.draftId}
          currentDocument={editor.document}
          onClose={() => setRecoveryOpen(false)}
          onRestore={(document) => {
            documentRequest.current++
            replaceDocument(document, "Circuit recovered")
          }}
        />
      )}
      {openLink && (
        <OpenLinkDialog
          onClose={() => setOpenLink(false)}
          onOpen={async (value) => {
            const request = ++documentRequest.current
            const url = new URL(value, location.href)
            if (
              !["https:", "http:"].includes(url.protocol) ||
              url.username ||
              url.password
            )
              throw new Error("Enter a valid circuit link")
            if (
              url.hostname === "go.lv-labs.com" &&
              /^\/[a-z0-9_-]+$/.test(url.pathname)
            ) {
              location.assign(url.href)
              return
            }
            const document = await readCircuitLink(url.hash)
            if (request !== documentRequest.current) return
            if (document) {
              replaceDocument(document, "Opened circuit link")
              return
            }
            const falstad = readFalstadCircuitLink(url)
            if (!falstad) throw new Error("Use a Wires, Falstad, or go.lv-labs.com circuit link")
            openFalstadCircuit(falstad, "Opened Falstad circuit link")
          }}
        />
      )}
      {importWarnings.length > 0 && (
        <EditorDialog title="Falstad import warnings" onClose={() => setImportWarnings([])}>
          <ul className="max-h-56 list-disc space-y-1 overflow-auto pl-5 text-sm">
            {importWarnings.map((warning, index) => <li key={index}>{importDiagnosticText(warning)}</li>)}
          </ul>
          <Button onClick={() => setImportWarnings([])}>Close</Button>
        </EditorDialog>
      )}
      {projectError && (
        <EditorDialog
          title="Could not complete action"
          onClose={() => setProjectError("")}
        >
          <p role="alert" className="whitespace-pre-wrap">{projectError}</p>
          <Button onClick={() => setProjectError("")}>Close</Button>
        </EditorDialog>
      )}
      {busWireId && (
        <BusWireInspector
          key={busWireId}
          {...busReading(busWireId)}
          plotted={new Set(editor.document.probes.flatMap(({ busBit }) => busBit?.wireId === busWireId ? [busBit.bit] : []))}
          canPlot={editor.scopeData.channels.length < 32}
          onClose={() => setBusWireId(null)}
          onPlot={bit => plotBusBit(busWireId, bit)}
        />
      )}
      {shareLink && (
        <EditorDialog title="Save to link" onClose={() => setShareLink("")}>
          <p className="text-sm">
            This link contains a snapshot. Later edits won’t change it. Anyone
            with the link can open a copy.
          </p>
          {shareLink.length > 8000 && (
            <p className="text-sm">
              This is a long link; some messaging apps may truncate it. A
              downloaded file is another way to share this circuit.
            </p>
          )}
          <textarea
            aria-label="Circuit share link"
            className="w-full rounded border p-2 text-xs"
            rows={4}
            readOnly
            value={shareLink}
            onFocus={(event) => event.target.select()}
          />
          <Button
            onClick={() => {
              void navigator.clipboard
                .writeText(shareLink)
                .catch(() =>
                  setProjectError(
                    "Could not copy automatically. Select and copy the link manually."
                  )
                )
            }}
          >
            Copy link
          </Button>
        </EditorDialog>
      )}
      {editingDrawing && (
        <DrawingProperties
          key={editingDrawing.id}
          drawing={editingDrawing}
          onClose={closeProperties}
          onApply={(drawing) => {
            editor.execute({ type: "setDrawing", drawing })
            closeProperties()
            setNotice("Drawing updated")
          }}
        />
      )}
      {editingComponent && (
        <ComponentProperties
          key={editingComponent.id}
          component={editingComponent}
          components={editor.document.electrical.components}
          onApply={applyEdit}
          onClose={() => closeProperties()}
          frame={frame}
          actions={componentActions(editingComponent)}
        />
      )}
      {editingProbe && probeDisplay && (
        <ProbeProperties
          key={editingProbe.id}
          label={editingProbe.label}
          display={probeDisplay}
          onClose={closeProperties}
          onApply={(label, display) => {
            editor.session.transaction("Voltage probe properties", (draft) => {
              const marker = draft.probes.find(
                ({ id }) => id === editingProbe.id
              )
              const pose = draft.layout.probes?.[editingProbe.id]
              if (!marker || !pose) return
              marker.label = label
              Object.assign(pose, display)
            })
            closeProperties()
          }}
        />
      )}
      {editingTrace && (
        <TraceProperties
          key={editingTrace.id}
          probe={editingTrace}
          channel={scopeWindow(
            editor.scopeData.channels,
            editor.scopeData.times,
            scopePropertiesSpan
          ).channels.find((c) => c.id === editingTrace.id)}
          span={scopePropertiesSpan}
          displayedScale={scopePropertiesScale}
          onClose={closeProperties}
          onApply={(settings) => {
            editor.session.transaction("Trace properties", (draft) => {
              const trace = draft.probes.find(
                (probe) => probe.id === editingTrace.id
              )
              if (trace)
                Object.assign(trace, settings, {
                  label:
                    settings.label ||
                    nextTraceName(draft.probes, "Wire", trace.id),
                })
            })
            closeProperties()
          }}
          onDelete={() => {
            editor.execute({
              type: "remove",
              selection: [{ kind: "probe", id: editingTrace.id }],
            })
            closeProperties()
          }}
        />
      )}
      {simulationSettingsOpen && (
        <SimulationSettings
          settings={editor.document.simulation}
          onClose={() => setSimulationSettingsOpen(false)}
          onApply={(settings) => {
            editor.session.transaction("Simulation settings", (draft) => {
              draft.simulation = settings
            })
          }}
        />
      )}
      <header
        className="flex flex-wrap items-center gap-2 border-b p-2 [-webkit-app-region:no-drag] [app-region:no-drag]"
        onPointerDown={(event) => event.stopPropagation()}
        onMouseDown={(event) => event.stopPropagation()}
      >
        {subcircuit && (
          <>
            <Button variant="outline" size="sm" onClick={subcircuit.close}>Back to parent sheet</Button>
            <span className="text-sm text-muted-foreground" aria-label="Sheet path">{subcircuit.path.join(" / ")}</span>
            {subcircuit.pinLayout && (
              <Button variant="outline" size="sm" onClick={() => setPinLayoutOpen(true)}>Edit pin layout…</Button>
            )}
            {subcircuit.switchModel?.models.some(({ id }) => id !== subcircuit.switchModel?.modelId) && (
              <Button variant="outline" size="sm" onClick={() => setSwitchModelOpen(true)}>Switch model…</Button>
            )}
            {subcircuit.logicVoltage && (
              <Button variant="outline" size="sm" onClick={() => setLogicVoltageOpen(true)}>Instance logic voltage…</Button>
            )}
            <Button size="sm" onClick={() => {
              try {
                subcircuit.apply(editor.session.document)
              } catch (cause) {
                setProjectError(cause instanceof Error ? cause.message : String(cause))
              }
            }}>{subcircuit.label}</Button>
            {subcircuit.alternate && (
              <Button variant="outline" size="sm" onClick={() => {
                try {
                  subcircuit.alternate?.apply(editor.session.document)
                } catch (cause) {
                  setProjectError(cause instanceof Error ? cause.message : String(cause))
                }
              }}>{subcircuit.alternate.label}</Button>
            )}
          </>
        )}
        <input
          ref={fileInput}
          type="file"
          accept=".json,.txt,.cir,.xml,application/json,text/plain,application/xml,text/xml"
          hidden
          onChange={(event) => {
            void openFile(event.target.files?.[0])
            event.currentTarget.value = ""
          }}
        />
        <input
          key={`${editor.draftId}:${title}`}
          aria-label="Circuit title"
          type="text"
          className="min-w-0 flex-1 bg-transparent font-medium underline-offset-4 outline-none not-focus:truncate focus-visible:underline"
          defaultValue={title}
          placeholder="Untitled circuit"
          onBlur={(event) => {
            const input = event.currentTarget
            input.value = input.value.trim() || title
            renameCircuit(input.value)
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            const input = event.currentTarget
            if (event.key === "Escape") {
              event.preventDefault()
              input.value = title
              input.blur()
            } else if (event.key === "Enter") {
              event.preventDefault()
              input.blur()
            } else if (
              (event.metaKey || event.ctrlKey) &&
              event.key.toLowerCase() === "s"
            ) {
              event.preventDefault()
              if (event.repeat) return
              input.blur()
              saveDocument()
            }
          }}
        />
        {autosave && editor.savedLocally !== null && (
          <span className="text-xs text-muted-foreground">
            {editor.savedLocally
              ? "Recovery draft saved"
              : "Save JSON to keep your work"}
          </span>
        )}
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {selectedInstance && <Button variant="outline" size="sm" onClick={() => inspectInstance(selectedInstance.id)}>Inspect live</Button>}
          {selectedWireId && busReading(selectedWireId).width > 1 && <Button variant="outline" size="sm" onClick={() => setBusWireId(selectedWireId)}>Inspect bus bits</Button>}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSimulationSettingsOpen(true)}
          >
            Simulation settings
          </Button>
          <div
            className="w-32 shrink-0 rounded px-2 py-1 text-xs text-muted-foreground [-webkit-app-region:no-drag] [app-region:no-drag]"
            onPointerDown={(event) => event.stopPropagation()}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <span>Simulation Speed</span>
            <Slider
              min={0}
              max={maxSimulationSpeed}
              value={editor.simulationSpeed}
              thumbAlignment="center"
              getAriaLabel={() => "Simulation Speed"}
              getAriaValueText={(formatted, value) =>
                value === defaultSimulationSpeed ? "Falstad default" : formatted
              }
              onValueChange={(value, details) => {
                if (typeof value !== "number") return
                const pointer =
                  details.reason === "drag" || details.reason === "track-press"
                editor.setSimulationSpeed(
                  pointer ? snapSimulationSpeed(value) : value
                )
              }}
              className="[&_[data-slot=slider-control]]:h-8"
            >
              <span
                aria-hidden="true"
                data-slot="simulation-speed-default-marker"
                className="pointer-events-none absolute top-1/2 mt-1.5 h-1 w-0.5 rounded-full bg-muted-foreground ltr:-translate-x-1/2 rtl:translate-x-1/2"
                style={{
                  insetInlineStart: `${(defaultSimulationSpeed / maxSimulationSpeed) * 100}%`,
                }}
              />
            </Slider>
          </div>
          {editor.simulation.runRequested ? (
            <Button size="sm" onClick={() => void editor.run.current?.pause()}>
              Stop
            </Button>
          ) : (
            <Button
              size="sm"
              disabled={
                !editor.simulation.accepted ||
                ["loading", "error", "empty"].includes(editor.simulation.status)
              }
              onClick={() => void editor.run.current?.run()}
            >
              Start
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            disabled={
              !editor.simulation.accepted ||
              editor.simulation.status === "loading"
            }
            onClick={() =>
              void editor.run.current
                ?.reset()
                .then(() => editor.run.current?.step(1))
                .catch(() => {})
            }
          >
            Reset
          </Button>
        </div>
      </header>

      {importFalstad && (
        <FalstadImportDialog
          definitionsOnly={importFalstad === "models"}
          onClose={() => setImportFalstad(null)}
          onImport={(document) => {
            if (importFalstad === "models") {
              editor.session.transaction("Import subcircuit models", (draft) => {
                const models = (draft.subcircuitModels ??= [])
                const existing = new Set(models.map(({ parameters }) => JSON.stringify(parameters)))
                for (const model of document.subcircuitModels ?? []) {
                  const key = JSON.stringify(model.parameters)
                  if (existing.has(key)) continue
                  models.push({ ...model, id: crypto.randomUUID() })
                  existing.add(key)
                }
              })
              setImportFalstad(null)
              return
            }
            documentRequest.current++
            replaceDocument(document, "Imported Falstad circuit")
            setImportFalstad(null)
          }}
        />
      )}
      <SliderResponseDock
        panel={
          analysis?.documentId === editor.document.id &&
          (analysis.kind === "bode" ? (
            <BodePanel
              document={editor.document}
              sliders={sliderItems}
              onClose={() => setAnalysis(null)}
            />
          ) : (
            <SliderResponsePanel
              key={analysis.item.id}
              document={editor.document}
              slider={analysis.item}
              onClose={() => setAnalysis(null)}
            />
          ))
        }
      >
        <div
          ref={workspace}
          className="relative flex min-h-0 min-w-0 flex-1 flex-col"
        >
          <div className={`flex min-h-0 min-w-0 flex-1 flex-col${inspection ? " invisible" : ""}`} inert={!!inspection}>
          <CircuitSheet
            active={!inspection}
            clipboard={clipboard}
            onCopy={onCopy}
            document={editor.document}
            execute={editor.execute}
            undo={editor.session.undo}
            redo={editor.session.redo}
            selection={selection}
            onSelection={setSelection}
            tool={tool}
            onToolChange={setTool}
            onAddProbe={addProbe}
            onPlotVoltage={plotVoltage}
            onPlotWireCurrent={plotWireCurrent}
            onInspectBus={setBusWireId}
            onPlotProbe={plotProbe}
            onWireDisplay={(ids, field, value) =>
              editor.session.transaction("Wire reading", (draft) => {
                for (const id of ids)
                  if (draft.layout.wires[id])
                    draft.layout.wires[id][field] = value
              })
            }
            onEdit={beginEdit}
            onInspectSubcircuit={inspectInstance}
            onEditSubcircuitModel={(id) => {
              cancelSliderAdjustment()
              void editor.run.current?.pause()
              setSubcircuitTarget({ kind: "model", id })
            }}
            onCreateSubcircuit={(name, selection) => {
              editor.session.execute({ type: "createSubcircuitFromSelection", name, selection })
            }}
            onOpenBode={() => {
              cancelSliderAdjustment()
              setAnalysis({ kind: "bode", documentId: editor.document.id })
            }}
            onConfigureSlider={(id) => {
              cancelSliderAdjustment()
              setEditingPropertySlider(undefined)
              setSliderComponentId(id)
            }}
            onPlotComponent={plotComponent}
            onToggleComponent={toggleComponent}
            onPressComponent={pressComponent}
            onReleaseComponent={releaseComponent}
            onSaveDocument={saveDocument}
            onRecoverDocument={() => setRecoveryOpen(true)}
            onOpenLink={() => setOpenLink(true)}
            onShareDocument={() => void shareProject()}
            onExportError={setProjectError}
            onExportImage={(blob, extension) => {
              const name =
                editor.document.title.replace(/[^\w -]/g, "").trim() || "circuit"
              download(blob, `${name}.${extension}`, blob.type)
            }}
            onOpenDocument={() => fileInput.current?.click()}
            onImportFalstad={(modelsOnly) => setImportFalstad(modelsOnly ? "models" : "circuit")}
            onNewDocument={newDocument}
            onLoadExample={loadExample}
            onLoadFalstadExample={loadFalstadExample}
            exampleNames={exampleNames}
            canUndo={editor.session.canUndo}
            canRedo={editor.session.canRedo}
            gridMode={gridMode}
            simulationRunning={!inspection && !!editor.simulation.runRequested}
            onGridModeChange={setGridMode}
            scopeRendering={scopeRendering}
            onScopeRenderingChange={setScopeRendering}
            hoveredTrace={hoveredTrace}
            onPlaceSlider={() =>
              setSliderPanel((current) => current ?? "placement")
            }
            sliderPreview={activeSliderAdjustment?.changes ?? null}
            onNotice={setNotice}
            frame={inspection ? null : frame}
            fitRequest={fitRequest}
            onViewportChange={scopeViewport.publish}
          />
          </div>
          {inspection && (
            <div className="absolute inset-0 flex min-h-0 flex-col overflow-auto">
              <SubcircuitInspector
                key={JSON.stringify(inspectionPath)}
                rootTitle={title}
                sheet={inspection.sheet}
                crumbs={inspection.crumbs}
                frame={frame}
                running={!!editor.simulation.runRequested}
                onNavigate={depth => setInspectionPath(current => current.slice(0, depth))}
                onOpen={id => setInspectionPath(current => [...current, id])}
                onProbe={plotInternalSignal}
              />
            </div>
          )}
          <ComponentSliderPanel
            open={sliderPanelOpen}
            dismissible={!sliderPanelRequired}
            focusOnOpen={sliderPanel === "manual"}
            documentId={editor.document.id}
            persistOrder={autosave}
            items={sliderItems}
            adjustment={activeSliderAdjustment}
            onPreview={previewSlider}
            onCommit={commitSlider}
            onCancelAdjustment={cancelSliderAdjustment}
            onClose={() => setSliderPanelVisibility(false)}
            onPlotResponse={(item) => {
              cancelSliderAdjustment()
              setAnalysis({ kind: "slider", documentId: editor.document.id, item })
            }}
            onEditPropertySlider={(config) => {
              cancelSliderAdjustment()
              setEditingPropertySlider(config)
              setSliderComponentId(config.componentId)
            }}
            onRemovePropertySlider={(id) => {
              cancelSliderAdjustment()
              updatePropertySliders((current) =>
                current.filter((slider) => slider.id !== id)
              )
            }}
          />
          {sliderComponent && (
            <PropertySliderDialog
              key={`${editor.document.id}:${sliderComponent.id}:${editingPropertySlider?.id ?? "new"}`}
              existing={editingPropertySlider}
              component={sliderComponent}
              onClose={() => setSliderComponentId(null)}
              onSave={(slider) => {
                updatePropertySliders((current) =>
                  editingPropertySlider
                    ? current.map((item) =>
                        item.id === slider.id ? slider : item
                      )
                    : [...current, slider]
                )
                setSliderComponentId(null)
                setSliderPanelVisibility(true)
              }}
            />
          )}
        </div>
      </SliderResponseDock>
      <div
        className="flex min-h-9 items-center gap-3 border-b px-2 text-xs"
        aria-label="Oscilloscope"
      >
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-expanded={scopeOpen}
          onClick={() => setScopeOpen((open) => !open)}
        >
          {scopeOpen ? "▾" : "▸"} Oscilloscope
        </Button>
        <span className="min-w-0 flex-1 truncate text-muted-foreground">
          {editor.scopeData.channels.length}{" "}
          {editor.scopeData.channels.length === 1 ? "trace" : "traces"} ·{" "}
          {editor.simulation.status === "error" ||
          editor.simulation.status === "empty" ||
          editor.simulation.status === "disposed"
            ? error || "Waiting for valid circuit"
            : editor.simulation.status === "loading"
              ? "Resetting"
              : editor.simulation.runRequested && editor.simulationSpeed > 0
                ? "Running"
                : "Paused"}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            editor.clearScope()
            clearScopeCursor()
          }}
        >
          Clear
        </Button>
      </div>
      {missingInspectionTraces.length > 0 && (
        <div className="max-h-24 overflow-auto border-b px-3 py-1 text-xs" aria-label="Unavailable scope traces">
          {missingInspectionTraces.map(trace => (
            <div key={trace.id} className="flex items-center justify-between gap-2">
              <span role="status">{trace.busBit
                ? `${trace.label ?? `Bus bit ${trace.busBit.bit}`} is unavailable. Check whether the wire still carries bit ${trace.busBit.bit}.`
                : `${trace.label ?? "Internal trace"}: target was removed or can no longer be measured.`}</span>
              <Button variant="ghost" size="xs" aria-label={`Remove unavailable trace ${trace.label ?? "Internal trace"}`} onClick={() => editor.execute({ type: "remove", selection: [{ kind: "probe", id: trace.id }] })}>Remove trace</Button>
            </div>
          ))}
        </div>
      )}
      <ScopeWorkspace
        key={editor.document.id}
        channels={editor.scopeData.channels}
        times={editor.scopeData.times}
        cursor={scopeCursor}
        open={scopeOpen}
        rendering={scopeRendering}
        sheet={workspace}
        hideSheetScopes={!!inspection}
        viewport={scopeViewport}
        savedLayout={editor.document.layout.scopes}
        onLayoutChange={saveScopeLayout}
        onDockOpen={() => setScopeOpen(true)}
        onTimeWindow={editor.setScopeTime}
        onDeleteScope={(ids) =>
          editor.execute({
            type: "remove",
            selection: ids.map((id) => ({ kind: "probe", id })),
          })
        }
        onTraceSettings={changeTraceSettings}
        onCursorCommit={setScopeCursor}
        onLeave={clearScopeCursor}
        onHoverTrace={setHoveredTrace}
        onProperties={(id, span, scale) => {
          setScopePropertiesSpan(span)
          setScopePropertiesScale(scale)
          cancelSliderAdjustment()
          setEditing({ kind: "trace", id })
        }}
      />
    </section>
  )
}
