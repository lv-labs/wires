import { circuitImage } from "./exportCircuitImage"
import {
  memo,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react"
import type { PointerEvent } from "react"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { core } from "./core"
import type { ScopeRendering } from "./scopeDisplay"
import { expandSelection } from "./expandSelection"
import { wheelCamera, zoomCamera, isPanStart } from "./viewport"
import { symbolBodyHit } from "./symbolHit"
import { moveAnchor } from "./moveAnchor"
import type {
  CircuitDocument,
  Component,
  Command,
  Drag,
  Entity,
  Frame,
  Hit,
  Orientation,
  Point,
  SheetSnapshot,
  Target,
  WireReadout,
} from "./core"
import { LedGlowControl } from "./LedGlowControl"
import { useLedGlow } from "./useLedGlow"
import { SymbolBody, SymbolLayer } from "./SymbolLayer"
import { WireLayer } from "./WireLayer"
import { scopeSource } from "./scopeSource"
import { DrawingLayer, DrawingShape, DrawingHandles } from "./DrawingLayer"
import { SelectionHitboxes } from "./SelectionHitboxes"
import { formatProbeVoltage } from "./voltageProbes"
import { DrawingProperties } from "./DrawingProperties"
import {
  makeDrawing,
  moveDrawingPoint,
  defaultDrawingStyle,
  drawingTools,
} from "./drawings"
import type { Drawing, DrawingKind, DrawingStyle, ScopeMeasurement } from "./core"
import { ComponentMenu } from "./ComponentMenu"
import { FalstadExampleMenu } from "./FalstadExampleMenu"
import { drawnSheet, sheetLayoutChange, SheetLayoutHandles } from "./SheetLayoutHandles"
import type { SheetHandle } from "./SheetLayoutHandles"
import { hasSlider } from "./componentSliders"
import type { SliderAdjustment } from "./componentSliders"

type Gesture =
  | { kind: "drawing"; origin: Point; shape: DrawingKind }
  | { kind: "drawingVertex"; drawing: Drawing; index: number }
  | { kind: "drawSheet"; origin: Point }
  | {
      kind: "sheetLayout"
      component: Component
      handle: SheetHandle
      origin: Point
      previewKey?: string
    }
  | {
      kind: "drag"
      origin: Point
      original: CircuitDocument
      selection: Entity[]
      drag?: Drag
      wireRoute?: { wireId: string; segment: number }
      collapseTo?: Entity
      probeAnchor?: string
      reconnectTo?: Target
      detached: boolean
      keyboard: boolean
      dx: number
      dy: number
      orientations: Orientation[]
    }
  | { kind: "pan"; origin: Point; camera: Point }
  | { kind: "box"; origin: Point; prior: Entity[] }
type Placement =
  | { kind: "component"; symbol: string; rotation: number; mirror: boolean; subcircuit?: Component["parameters"]; once?: boolean }
  | { kind: "probe"; id: string; tip: Point }
  | {
      kind: "paste"
      base: CircuitDocument
      tokens: Set<string>
      entities: Entity[]
      anchor: Point
      orientations: Orientation[]
    }
type WireDraft = {
  from: Target
  points: Point[]
  automatic?: boolean
  firstAxis?: "x" | "y"
  reversePosture?: boolean
  lastClick?: Point & { time: number }
}

function routeLeg(document: CircuitDocument, route: WireDraft, end: Point): Point[] {
  const start = route.points.at(-1)!
  if (route.automatic) {
    const result = core.geometry.routedWireLeg(document, start, end)
    if (result) return result
  }
  if (start.x === end.x && start.y === end.y) return []
  if (start.x === end.x || start.y === end.y) return [end]
  const verticalFirst = (route.firstAxis === "y") !== !!route.reversePosture
  const corner =
    verticalFirst
      ? { x: start.x, y: end.y }
      : { x: end.x, y: start.y }
  return [corner, end]
}

function entityFromHit(hit: Hit | null): Entity | null {
  if (!hit) return null
  if (hit.kind === "pin") return { kind: "component", id: hit.componentId }
  if ("junctionId" in hit) return { kind: "junction", id: hit.junctionId }
  if ("id" in hit) return { kind: hit.kind, id: hit.id }
  return null
}

function pasteDocument(
  placement: Extract<Placement, { kind: "paste" }>,
  point: Point,
  contacts: boolean
) {
  const draft = structuredClone(placement.base)
  core.editing.transformSelection(
    draft,
    placement.tokens,
    point.x - placement.anchor.x,
    point.y - placement.anchor.y,
    { orientations: placement.orientations, contacts }
  )
  return draft
}

export const CircuitSheet = memo(function CircuitSheet({
  active = true,
  clipboard,
  onCopy,
  document,
  execute,
  undo,
  redo,
  selection,
  onSelection,
  tool,
  onToolChange,
  onAddProbe,
  onPlotVoltage,
  onPlotWireCurrent,
  onInspectBus,
  onPlotProbe,
  onWireDisplay,
  onEdit,
  onOpenSheet,
  onInspectSubcircuit,
  onConfigureSlider,
  onOpenBode,
  onPlotComponent,
  onToggleComponent,
  onPressComponent,
  onReleaseComponent,
  onSaveDocument,
  onRecoverDocument,
  onOpenLink,
  onExportImage,
  onExportError,
  onShareDocument,
  onOpenDocument,
  onImportSheet,
  onOpenSheetLibrary,
  onSaveSheetToLibrary,
  sheetPlacement,
  onSheetPlacementStarted,
  onImportFalstad,
  onNewDocument,
  onLoadExample,
  onLoadFalstadExample,
  exampleNames,
  canUndo,
  canRedo,
  gridMode,
  simulationRunning = false,
  onGridModeChange,
  showSymbolVoltage,
  onShowSymbolVoltageChange,
  scopeRendering,
  onScopeRenderingChange,
  hoveredTrace = null,
  onPlaceSlider,
  sliderPreview,
  onNotice,
  frame,
  fitRequest,
  onViewportChange,
}: {
  active?: boolean
  clipboard: CircuitDocument | null
  onCopy: (fragment: CircuitDocument) => void
  document: CircuitDocument
  execute: (c: Command) => unknown
  undo: () => void
  redo: () => void
  selection: Entity[]
  onSelection: (s: Entity[]) => void
  tool: string
  onToolChange: (tool: string) => void
  onAddProbe: (target: Target) => void
  onPlotVoltage: (target: Target) => void
  onPlotWireCurrent: (wireId: string) => void
  onInspectBus: (wireId: string) => void
  onPlotProbe: (id: string) => void
  onWireDisplay?: (
    ids: string[],
    field: WireReadout,
    value: boolean
  ) => void
  onConfigureSlider: (id: string) => void
  onOpenBode: () => void
  onPlotComponent: (id: string, pin?: string, measurement?: "voltage" | ScopeMeasurement) => void
  onEdit: (entity: Entity) => void
  onOpenSheet: (id: string) => void
  onInspectSubcircuit: (id: string) => void
  onToggleComponent: (id: string) => void
  onPressComponent: (id: string) => void
  onReleaseComponent: (id: string) => void
  onSaveDocument: () => void
  onRecoverDocument?: () => void
  onOpenLink?: () => void
  onExportImage?: (blob: Blob, format: "svg" | "png") => void
  onExportError?: (message: string) => void
  onShareDocument?: () => void
  onOpenDocument: () => void
  onImportSheet: () => void
  onOpenSheetLibrary: () => void
  onSaveSheetToLibrary: () => void
  sheetPlacement: SheetSnapshot | null
  onSheetPlacementStarted: () => void
  onImportFalstad?: () => void
  onNewDocument: () => void
  onLoadExample: (name: string) => void
  onLoadFalstadExample: (file: string, title: string, scopeWarning?: boolean) => void
  exampleNames: string[]
  canUndo: boolean
  canRedo: boolean
  simulationRunning?: boolean
  gridMode: "dots" | "lines" | "off"
  onGridModeChange: (mode: "dots" | "lines" | "off") => void
  showSymbolVoltage: boolean
  onShowSymbolVoltageChange: (show: boolean) => void
  scopeRendering: ScopeRendering
  onScopeRenderingChange: (rendering: ScopeRendering) => void
  hoveredTrace?: string | null
  onPlaceSlider: () => void
  sliderPreview: SliderAdjustment[] | null
  onNotice: (message: string) => void
  frame?: Frame | null
  fitRequest: number
  onViewportChange?: (camera: {
    x: number
    y: number
    scale: number
    top: number
  }) => void
}) {
  const [ledGlow, setLedGlow] = useLedGlow()
  const [drawingStyle, setDrawingStyle] =
    useState<DrawingStyle>(defaultDrawingStyle)
  const [styleOpen, setStyleOpen] = useState(false)
  const [drawingDraft, setDrawingDraft] = useState<Drawing | null>(null)
  const [showWireVoltage, setShowWireVoltage] = useState(true)
  const [showSelectionHitboxes, setShowSelectionHitboxes] = useState(false)
  const [showWireCurrent, setShowWireCurrent] = useState(true)
  const [crosshairMode, setCrosshairMode] = useState<"off" | "small" | "full">(
    () => {
      try {
        const saved = localStorage.getItem("circuit-editor.crosshairs.v1")
        return saved === "off" || saved === "full" ? saved : "small"
      } catch {
        return "small"
      }
    }
  )
  const [crosshairPointer, setCrosshairPointer] = useState<Point | null>(null)
  useEffect(() => {
    try {
      localStorage.setItem("circuit-editor.crosshairs.v1", crosshairMode)
    } catch {
      // Keep the preference for this session when storage is unavailable.
    }
  }, [crosshairMode])
  const svg = useRef<SVGSVGElement>(null),
    gesture = useRef<Gesture | null>(null)
  const [itemMenu, setItemMenu] = useState<{
    x: number
    y: number
    entity: Entity
    target: Target
  } | null>(null)
  const menuEndpoint = itemMenu?.entity.kind === "wire"
    ? document.electrical.wires.find(({ id }) => id === itemMenu.entity.id)?.from
    : itemMenu?.entity.kind === "junction" ? itemMenu.target : undefined
  const menuWireId = itemMenu?.entity.kind === "wire" ? itemMenu.entity.id : null
  const menuBusTerminal = useMemo(() => menuWireId ? core.geometry.busWireTerminal(document, menuWireId) : null, [document, menuWireId])
  const menuBusVoltages = menuBusTerminal && frame?.busVoltages?.[menuBusTerminal.componentId]?.[menuBusTerminal.pinId]
  const menuBus = (menuEndpoint && (core.geometry.busConnections(document).widths.get(core.geometry.referenceKey(menuEndpoint)) ?? 1) > 1) ||
    (!!menuBusVoltages && menuBusVoltages.length > 1)
  const [componentMenuOpen, setComponentMenuOpen] = useState(false)
  const [componentMenuPosition, setComponentMenuPosition] =
    useState<Point | null>(null)
  const clientPointer = useRef<Point | null>(null)
  const [placement, setPlacement] = useState<Placement | null>(null)
  const [sheetOrigin, setSheetOrigin] = useState<Point | null>(null)
  const lastBodyClick = useRef<{
    id: string
    time: number
    x: number
    y: number
  } | null>(null)
  const spacePan = useRef(false)
  const pressedPush = useRef<string | null>(null)
  const [pressedSwitch, setPressedSwitch] = useState<string | null>(null)
  const selectedComponents = useMemo(
    () =>
      selection
        .filter((item) => item.kind === "component")
        .map((item) => item.id),
    [selection]
  )
  const [camera, setCamera] = useState({ x: 150, y: 100, scale: 0.448 })
  const viewportOffset = useRef({ x: 0, y: 0 })
  const publishViewport = useEffectEvent(() => {
    const offset = viewportOffset.current
    onViewportChange?.({
      x: camera.x + offset.x,
      y: camera.y + offset.y,
      scale: camera.scale,
      top: offset.y,
    })
  })
  // Read geometry only when the SVG actually resizes, never during pan/zoom.
  useLayoutEffect(() => {
    const element = svg.current
    if (!element || !onViewportChange) return
    const measure = () => {
      const rect = element.getBoundingClientRect()
      const parent = element.parentElement!.getBoundingClientRect()
      viewportOffset.current = {
        x: rect.left - parent.left,
        y: rect.top - parent.top,
      }
      publishViewport()
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [onViewportChange])
  useLayoutEffect(() => {
    publishViewport()
  }, [camera, onViewportChange])
  const [preview, setPreview] = useState<CircuitDocument | null>(null)
  const [box, setBox] = useState<{ a: Point; b: Point } | null>(null)
  const [route, setRoute] = useState<WireDraft | null>(null)
  const wireContinuation = useRef<Point | null>(null)
  const [hover, setHover] = useState<Point | null>(null)
  const [cursor, setCursor] = useState<Point>({ x: 0, y: 0 })
  const pointer = useRef<Point | null>(null)
  const pasted = useMemo(
    () =>
      placement?.kind === "paste"
        ? pasteDocument(placement, cursor, false)
        : null,
    [placement, cursor]
  )
  const effective = useMemo(
    () =>
      pressedSwitch &&
      document.electrical.components.some(({ id }) => id === pressedSwitch)
        ? core.editing.momentaryDocument(document, pressedSwitch)
        : document,
    [document, pressedSwitch]
  )
  const grid = useId(),
    shown = preview || pasted || effective
  const highlightedSource = useMemo(
    () => (hoveredTrace ? scopeSource(shown, hoveredTrace) : null),
    [shown, hoveredTrace]
  )
  const releaseMomentary = useEffectEvent((id: string) =>
    onReleaseComponent(id)
  )
  const resumeRoute = useEffectEvent((point: Point) =>
    startRoute(targetAt(point, true))
  )
  useEffect(() => {
    // Resolve the continuation against the committed document, which may have split or merged wires.
    const continuation = wireContinuation.current
    wireContinuation.current = null
    gesture.current = null
    setPreview(null)
    setDrawingDraft(null)
    setBox(null)
    if (continuation) resumeRoute(continuation)
    else {
      setRoute(null)
      setHover(null)
    }
    setPlacement((current) => (current?.kind === "component" ? current : null))
    lastBodyClick.current = null
    pressedPush.current = null
    setPressedSwitch(null)
  }, [document])
  useEffect(() => {
    const element = svg.current!
    const surface = element.parentElement!
    const wheel = (event: WheelEvent) => {
      const target = event.target
      if (
        !(target instanceof Element) ||
        (!element.contains(target) && !target.closest("[data-sheet-scope]"))
      )
        return
      event.preventDefault()
      if (gesture.current && gesture.current.kind !== "pan") return
      const bounds = element.getBoundingClientRect()
      setCamera((current) =>
        wheelCamera(current, event, {
          x: event.clientX - bounds.left,
          y: event.clientY - bounds.top,
        })
      )
    }
    surface.addEventListener("wheel", wheel, { passive: false })
    return () => surface.removeEventListener("wheel", wheel)
  }, [])
  const scopePanPointer = useRef<number | null>(null)
  const startScopePan = useEffectEvent((event: globalThis.PointerEvent) => {
    if (
      !(event.target instanceof Element) ||
      !event.target.closest("[data-sheet-scope]")
    )
      return
    if (
      event.button !== 1 &&
      !(event.button === 0 && (tool === "pan" || spacePan.current))
    )
      return
    if (gesture.current || pressedPush.current) return
    event.preventDefault()
    event.stopPropagation()
    const element = svg.current!
    element.focus({ preventScroll: true })
    scopePanPointer.current = event.pointerId
    gesture.current = {
      kind: "pan",
      origin: local(event.clientX, event.clientY),
      camera,
    }
    element.parentElement!.setPointerCapture(event.pointerId)
  })
  const moveScopePan = useEffectEvent((event: globalThis.PointerEvent) => {
    if (scopePanPointer.current !== event.pointerId) return
    event.preventDefault()
    event.stopPropagation()
    const active = gesture.current
    if (active?.kind !== "pan") return
    const screen = local(event.clientX, event.clientY)
    pointer.current = screen
    clientPointer.current = { x: event.clientX, y: event.clientY }
    setCamera((current) => ({
      ...current,
      x: active.camera.x + screen.x - active.origin.x,
      y: active.camera.y + screen.y - active.origin.y,
    }))
  })
  useEffect(() => {
    const surface = svg.current!.parentElement!
    const down = (event: globalThis.PointerEvent) => startScopePan(event)
    const move = (event: globalThis.PointerEvent) => moveScopePan(event)
    const end = (event: globalThis.PointerEvent) => {
      if (scopePanPointer.current !== event.pointerId) return
      scopePanPointer.current = null
      if (gesture.current?.kind === "pan") gesture.current = null
      event.stopPropagation()
      if (surface.hasPointerCapture(event.pointerId))
        surface.releasePointerCapture(event.pointerId)
    }
    surface.addEventListener("pointerdown", down, true)
    surface.addEventListener("pointermove", move, true)
    surface.addEventListener("pointerup", end, true)
    surface.addEventListener("pointercancel", end, true)
    surface.addEventListener("lostpointercapture", end, true)
    return () => {
      surface.removeEventListener("pointerdown", down, true)
      surface.removeEventListener("pointermove", move, true)
      surface.removeEventListener("pointerup", end, true)
      surface.removeEventListener("pointercancel", end, true)
      surface.removeEventListener("lostpointercapture", end, true)
    }
  }, [])
  useEffect(() => {
    const up = (event: globalThis.KeyboardEvent) => {
      if (event.key === " ") spacePan.current = false
    }
    const blur = () => {
      spacePan.current = false
      if (pressedPush.current) releaseMomentary(pressedPush.current)
      pressedPush.current = null
      setPressedSwitch(null)
      lastBodyClick.current = null
      if (gesture.current?.kind === "drag") gesture.current.drag?.cancel()
      gesture.current = null
      setPreview(null)
      setBox(null)
      setSheetOrigin(null)
      setPlacement((current) =>
        current?.kind === "component" ? current : null
      )
    }
    window.addEventListener("keyup", up)
    window.addEventListener("blur", blur)
    return () => {
      window.removeEventListener("keyup", up)
      window.removeEventListener("blur", blur)
    }
  }, [])
  function local(clientX: number, clientY: number) {
    const r = svg.current!.getBoundingClientRect()
    return { x: clientX - r.left, y: clientY - r.top }
  }
  function world(p: Point) {
    return {
      x: (p.x - camera.x) / camera.scale,
      y: (p.y - camera.y) / camera.scale,
    }
  }
  const snapped = (p: Point) => ({
    x: core.geometry.snap(p.x),
    y: core.geometry.snap(p.y),
  })
  function changeTool(next: string) {
    if (gesture.current?.kind === "drag") gesture.current.drag?.cancel()
    lastBodyClick.current = null
    if (pressedPush.current) onReleaseComponent(pressedPush.current)
    pressedPush.current = null
    setPressedSwitch(null)
    gesture.current = null
    setPreview(null)
    setBox(null)
    setSheetOrigin(null)
    wireContinuation.current = null
    setRoute(null)
    setHover(null)
    setPlacement(null)
    setDrawingDraft(null)
    onToolChange(next)
  }
  function cancel() {
    changeTool("select")
  }
  function selectForCommand() {
    if (selection.length) return selection
    const hit = pointer.current
      ? entityFromHit(selectionHit(world(pointer.current)))
      : null
    if (!hit) return []
    onSelection([hit])
    return [hit]
  }
  const canExpandSelection = selection.some(
    ({ kind }) => kind === "component" || kind === "wire" || kind === "junction"
  )
  function expandSheetSelection() {
    if (
      !canExpandSelection ||
      gesture.current ||
      route ||
      placement ||
      drawingDraft
    )
      return
    const next = expandSelection(document, selection)
    if (next !== selection) onSelection(next)
  }
  function copyItems(): CircuitDocument | null {
    if (gesture.current || route || placement) return null
    const chosen = selectForCommand()
    if (!chosen.length) return null
    const fragment = core.editing.copySelection(
      document,
      new Set(chosen.map(({ kind, id }) => core.geometry.token(kind, id)))
    )
    if (
      !fragment.electrical.components.length &&
      !fragment.electrical.junctions.length &&
      !fragment.electrical.wires.length &&
      !fragment.layout.drawings?.length
    )
      return null
    onCopy(fragment)
    return fragment
  }
  function pasteItems() {
    if (clipboard) beginPaste(clipboard)
  }
  function duplicateItems() {
    const fragment = copyItems()
    if (fragment) beginPaste(fragment)
  }
  function beginPaste(fragment: CircuitDocument) {
    if (gesture.current || route || placement) return
    const points = [
      ...Object.values(fragment.layout.components),
      ...Object.values(fragment.layout.junctions),
      ...(fragment.layout.drawings ?? []).flatMap((item) => item.points),
    ]
    const anchor = snapped(
      points.reduce((min, point) => ({
        x: Math.min(min.x, point.x),
        y: Math.min(min.y, point.y),
      }))
    )
    const base = structuredClone(document)
    const tokens = core.editing.pasteSelection(base, fragment, {
      componentReferences: false,
    })
    const entities = [...tokens].map((token): Entity => {
      const [kind, id] = JSON.parse(token)
      return { kind, id }
    })
    if (pointer.current) setCursor(snapped(world(pointer.current)))
    cancel()
    setPlacement({
      kind: "paste",
      base,
      tokens,
      entities,
      anchor,
      orientations: [],
    })
    svg.current?.focus()
  }
  function componentBounds(component: Component) {
    if (component.kind === "labeledNode") {
      const body = svg.current?.querySelector<SVGGElement>(
        `[data-symbol-body="${CSS.escape(component.id)}"]`
      )
      const content = body?.closest<SVGGElement>("[data-circuit-content]")
      const matrix = content?.getScreenCTM()
      if (body && matrix) {
        const rect = body.getBoundingClientRect()
        const inverse = matrix.inverse()
        const topLeft = new DOMPoint(rect.left, rect.top).matrixTransform(
          inverse
        )
        const bottomRight = new DOMPoint(rect.right, rect.bottom).matrixTransform(
          inverse
        )
        const padding = core.geometry.grid / 2
        return {
          x: topLeft.x - padding,
          y: topLeft.y - padding,
          right: bottomRight.x + padding,
          bottom: bottomRight.y + padding,
        }
      }
    }
    return core.geometry.bounds(document, component)
  }
  function fit() {
    const bounds = document.electrical.components.map(componentBounds)
    const points = [
      ...document.electrical.junctions.map(
        ({ id }) => document.layout.junctions[id]
      ),
      ...document.electrical.wires.flatMap((wire) =>
        core.geometry.route(document, wire)
      ),
      ...(document.layout.drawings ?? []).flatMap((item) => {
        const b = core.geometry.drawingBounds(item)
        return [
          { x: b.x, y: b.y },
          { x: b.right, y: b.bottom },
        ]
      }),
      ...bounds.flatMap((b) => [
        { x: b.x, y: b.y },
        { x: b.right, y: b.bottom },
      ]),
      ...Object.values(document.layout.scopes?.panes ?? {}).flatMap((pane) =>
        pane.mode === "sheet"
          ? [pane, { x: pane.x + pane.width, y: pane.y + pane.height }]
          : []
      ),
      ...document.probes.flatMap((probe) => {
        if (probe.kind !== "voltage" || !document.layout.probes?.[probe.id])
          return []
        const voltage = frame
          ? core.geometry.probeVoltage(document, probe, frame)
          : undefined
        const bounds = core.geometry.probeBounds(document, probe, voltage)
        return [bounds, { x: bounds.right, y: bounds.bottom }]
      }),
    ]
    const rect = svg.current?.getBoundingClientRect()
    if (!rect) return
    if (!points.length) {
      setCamera({ x: rect.width / 2, y: rect.height / 2, scale: 0.32 })
      return
    }
    const left = Math.min(...points.map((p) => p.x)),
      right = Math.max(...points.map((p) => p.x))
    const top = Math.min(...points.map((p) => p.y)),
      bottom = Math.max(...points.map((p) => p.y))
    const scale = Math.max(
      0.064,
      Math.min(
        0.416,
        (rect.width - 150) / (right - left + 50),
        (rect.height - 150) / (bottom - top + 50)
      )
    )
    setCamera({
      scale,
      x: rect.width / 2 - ((left + right) / 2) * scale,
      y: rect.height / 2 - ((top + bottom) / 2) * scale,
    })
  }
  const resetForDocument = useEffectEvent(() => cancel())
  const fitRequested = useEffectEvent(() => fit())
  useEffect(() => {
    resetForDocument()
    const handle = requestAnimationFrame(fitRequested)
    return () => cancelAnimationFrame(handle)
  }, [fitRequest])
  useEffect(() => {
    const sheet = svg.current
    if (!sheet) return
    let size = sheet.getBoundingClientRect()
    const observer = new ResizeObserver(() => {
      const next = sheet.getBoundingClientRect()
      const dx = (next.width - size.width) / 2
      const dy = (next.height - size.height) / 2
      const firstVisible = !size.width && !!next.width
      size = next
      if (firstVisible) fitRequested()
      else if (dx || dy)
        setCamera((current) => ({
          ...current,
          x: current.x + dx,
          y: current.y + dy,
        }))
    })
    observer.observe(sheet)
    return () => observer.disconnect()
  }, [])
  function zoom(factor: number) {
    const rect = svg.current?.getBoundingClientRect()
    if (rect)
      setCamera((current) =>
        zoomCamera(current, { x: rect.width / 2, y: rect.height / 2 }, factor)
      )
  }
  function changeHistory(action: () => void) {
    cancel()
    action()
  }
  function removeSelection() {
    if (
      gesture.current ||
      placement?.kind === "paste" ||
      placement?.kind === "probe"
    )
      return
    const chosen = selectForCommand()
    if (chosen.length) execute({ type: "remove", selection: chosen })
  }
  function beginTransform(detached: boolean) {
    if (
      gesture.current ||
      route ||
      (placement && placement.kind !== "component")
    )
      return
    cancel()
    const chosen = selectForCommand()
    if (!chosen.length) return
    const point = pointer.current ? world(pointer.current) : cursor
    if (detached && chosen.length === 1 && chosen[0].kind === "probe") {
      beginProbeMove(chosen[0].id, point)
      return
    }
    const hit = selectionHit(point)
    const wire =
      chosen.length === 1 && chosen[0].kind === "wire" ? chosen[0] : null
    startDrag(
      point,
      chosen,
      true,
      detached,
      !detached && wire
        ? {
            wireId: wire.id,
            segment:
              hit?.kind === "wire" && "segment" in hit && hit.id === wire.id
                ? hit.segment
                : 0,
          }
        : undefined
    )
    const moving = gesture.current as Gesture | null
    if (
      moving?.kind === "drag" &&
      chosen.some(({ kind }) => kind === "component")
    ) {
      moving.origin = moveAnchor(document, chosen, point)
      setCursor(snapped(point))
      updateDragPosition(moving, point)
    }
    svg.current?.focus()
  }
  function beginProbeMove(id: string, point: Point) {
    const target = targetAt(point, true)
    const tip = targetPoint(target)
    setPlacement({ kind: "probe", id, tip })
    setHover(target.kind === "point" ? null : tip)
    onSelection([{ kind: "probe", id }])
    svg.current?.focus()
  }
  function beginPlacement(symbol: string, subcircuit?: Component["parameters"], once = false) {
    cancel()
    if (pointer.current) setCursor(snapped(world(pointer.current)))
    const reverseOpAmp = symbol === "opampMinusTop"
    setPlacement({
      kind: "component",
      symbol,
      rotation: reverseOpAmp ? 180 : 0,
      mirror: reverseOpAmp,
      subcircuit,
      once,
    })
    svg.current?.focus()
  }
  const startSheetPlacement = useEffectEvent((sheet: SheetSnapshot) => {
    beginPlacement("subcircuit", sheet, true)
    onSheetPlacementStarted()
  })
  useEffect(() => {
    if (sheetPlacement) startSheetPlacement(sheetPlacement)
  }, [sheetPlacement])
  const shortcut = useEffectEvent((event: globalThis.KeyboardEvent) => {
    const target = event.target
    if (
      event.defaultPrevented ||
      event.altKey ||
      !active ||
      componentMenuOpen ||
      itemMenu !== null ||
      !(target instanceof Element) ||
      target.closest("[data-slider-response-dock]")
    )
      return
    const key = event.key.toLowerCase()
    const command = event.ctrlKey || event.metaKey
    if (
      drawingDraft?.kind === "polygon" &&
      !target.closest("input,textarea,select,[contenteditable=true]")
    ) {
      if (key === "Enter") {
        event.preventDefault()
        finishPolygon()
        return
      }
      if (key === "Backspace") {
        event.preventDefault()
        setDrawingDraft((d) =>
          d ? { ...d, points: d.points.slice(0, -1) } : null
        )
        return
      }
    }
    if (
      key === "w" &&
      !command &&
      !target.closest("input, textarea, select, [role=menu], [role=dialog]") &&
      !(target instanceof HTMLElement && target.isContentEditable)
    ) {
      const sheet = svg.current
      if (!sheet) return
      event.preventDefault()
      if (event.repeat) return
      const { width, height } = sheet.getBoundingClientRect()
      const point = world(pointer.current ?? { x: width / 2, y: height / 2 })
      const endpoint = targetAt(point, true)
      if (route) connect(endpoint, true)
      else {
        changeTool(tool === "routedWire" ? "routedWire" : "wire")
        startRoute(endpoint)
      }
      sheet.focus()
      return
    }
    // Scope editing owns Delete etc.; sheet navigation remains available over sheet scopes.
    if (
      target.closest("[data-sheet-scope]") &&
      !target.closest(
        "input, textarea, select, button, [role=menu], [role=dialog], [contenteditable=true]"
      ) &&
      !command
    ) {
      if (key === " ") {
        event.preventDefault()
        spacePan.current = true
        return
      }
      if (["+", "=", "-", "0"].includes(key)) {
        event.preventDefault()
        if (key === "0") fit()
        else zoom(key === "-" ? 1 / 1.2 : 1.2)
        return
      }
    }
    const sliderHistoryShortcut =
      command && key === "z" && target.closest("[data-component-slider-panel]")
    if (
      (!sliderHistoryShortcut &&
        target.closest(
          "input, textarea, select, [role=checkbox], [role=menu], [role=dialog], [data-component-slider-panel], [data-scope-workspace]"
        )) ||
      (target instanceof HTMLElement && target.isContentEditable)
    )
      return
    const sheet = svg.current
    if (
      !sheet ||
      (target !== window.document.body &&
        !sheet.closest("section")?.contains(target))
    )
      return
    if (command) {
      if (!["a", "s", "o", "z", "c", "d", "v"].includes(key)) return
      event.preventDefault()
      if (event.repeat) return
      if (key === "a") {
        cancel()
        const all: Entity[] = [
          ...document.electrical.components.map(({ id }): Entity => ({
            kind: "component",
            id,
          })),
          ...document.electrical.wires.map(({ id }): Entity => ({
            kind: "wire",
            id,
          })),
          ...document.electrical.junctions.map(({ id }): Entity => ({
            kind: "junction",
            id,
          })),
          ...document.probes
            .filter(
              (probe) =>
                probe.kind === "voltage" && document.layout.probes?.[probe.id]
            )
            .map(({ id }): Entity => ({ kind: "probe", id })),
          ...(document.layout.drawings ?? []).map(({ id }): Entity => ({
            kind: "drawing",
            id,
          })),
        ]
        onSelection(all)
        sheet.focus({ preventScroll: true })
      }
      if (key === "s") onSaveDocument()
      if (key === "o") onOpenDocument()
      if (key === "z") changeHistory(event.shiftKey ? redo : undo)
      if (key === "c") copyItems()
      if (key === "v") pasteItems()
      if (key === "d") duplicateItems()
      return
    }

    if (key === "/" && route && !route.automatic) {
      event.preventDefault()
      if (!event.repeat) {
        setRoute((draft) =>
          draft ? { ...draft, reversePosture: !draft.reversePosture } : null
        )
      }
      return
    }
    if (key === " " || key === "enter") {
      if (target.closest("button, a")) return
      if (key === " ") {
        event.preventDefault()
        spacePan.current = true
      } else if (route) {
        event.preventDefault()
        const point = pointer.current ? world(pointer.current) : cursor
        connect(targetAt(point, true))
      } else if (placement?.kind === "probe") {
        event.preventDefault()
        place(pointer.current ? world(pointer.current) : cursor)
      }
      return
    }
    if (key === "escape") {
      event.preventDefault()
      cancel()
      onSelection([])
      return
    }
    if (key === "delete" || key === "backspace") {
      event.preventDefault()
      removeSelection()
      return
    }
    if (event.repeat) return
    if (key === "u" && !event.shiftKey) {
      event.preventDefault()
      expandSheetSelection()
      return
    }
    if (key === "a" && !event.shiftKey) {
      event.preventDefault()
      cancel()
      const rect = svg.current?.getBoundingClientRect()
      setComponentMenuPosition(
        clientPointer.current ??
          (rect
            ? { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }
            : null)
      )
      setComponentMenuOpen(true)
      return
    }
    if (key === "m" || key === "g") {
      beginTransform(key === "m")
      return
    }
    if (key === "r") {
      orient({ rotate: event.shiftKey ? 90 : -90 })
      return
    }
    if (key === "x" || key === "y") {
      orient({ axis: key })
      return
    }
    if (gesture.current || (placement && placement.kind !== "component")) return
    if (key === "l" && !event.shiftKey) {
      event.preventDefault()
      beginPlacement("localLabel")
      return
    }
    if (key === "e") {
      event.preventDefault()
      cancel()
      const entity = selectForCommand().find(
        (item) =>
          item.kind === "component" ||
          item.kind === "probe" ||
          item.kind === "drawing"
      )
      if (entity) onEdit(entity)
      return
    }
    if (key === "0") fit()
    if (["+", "=", "-"].includes(key)) zoom(key === "-" ? 1 / 1.2 : 1.2)
    if (key === "h") changeTool("pan")
    if (key === "1") cancel()
    if (key === "p") {
      event.preventDefault()
      changeTool("probe")
      sheet.focus({ preventScroll: true })
    }
  })
  useEffect(() => {
    const listener = (event: globalThis.KeyboardEvent) => shortcut(event)
    window.document.addEventListener("keydown", listener)
    return () => window.document.removeEventListener("keydown", listener)
  }, [])

  function place(point: Point) {
    if (!placement) return
    if (placement.kind === "probe") {
      const target = targetAt(point, true)
      if (target.kind === "point") {
        onNotice("Place the probe tip on a wire, pin or junction.")
        return
      }
      if (
        execute({ type: "moveProbe", id: placement.id, target }) !== undefined
      ) {
        setPlacement(null)
        setHover(null)
      }
      return
    }
    const { x, y } = snapped(point)
    if (placement.kind === "component") {
      const id = execute({
        type: "addComponent",
        kind: placement.symbol,
        rotation: placement.rotation,
        mirror: placement.mirror,
        subcircuit: placement.subcircuit,
        x,
        y,
      })
      if (typeof id === "string") {
        onSelection([{ kind: "component", id }])
        if (placement.once) setPlacement(null)
        const kind =
          core.catalog.placementDefinitions[placement.symbol].kind ??
          placement.symbol
        if (hasSlider({ kind })) onPlaceSlider()
      }
    } else {
      const next = pasteDocument(placement, { x, y }, true)
      const added = execute({ type: "replace", document: next })
      if (
        added &&
        next.electrical.components.some(
          (component) =>
            hasSlider(component) &&
            placement.tokens.has(core.geometry.token("component", component.id))
        )
      )
        onPlaceSlider()
      onSelection(placement.entities)
      setPlacement(null)
    }
  }
  function startDrag(
    p: Point,
    chosen: Entity[],
    keyboard = false,
    detached = false,
    wireRoute?: { wireId: string; segment: number },
    collapseTo?: Entity
  ) {
    const hit = selectionHit(p)
    const probeAnchor =
      !keyboard &&
      chosen.length === 1 &&
      chosen[0].kind === "probe" &&
      hit?.kind === "probe" &&
      "anchor" in hit &&
      hit.anchor &&
      hit.id === chosen[0].id
        ? hit.id
        : undefined
    gesture.current = {
      kind: "drag",
      probeAnchor,
      origin: snapped(p),
      original: document,
      selection: chosen,
      keyboard,
      detached,
      wireRoute,
      collapseTo,
      orientations: [],
      dx: 0,
      dy: 0,
      drag: detached
        ? undefined
        : core.editing.createDragSession(
            document,
            new Set(chosen.map((s) => core.geometry.token(s.kind, s.id))),
            wireRoute
          ),
    }
  }
  function finish(shift = false) {
    const g = gesture.current
    if (g?.kind === "drag") {
      const loose =
        g.selection.length === 1 &&
        g.selection[0].kind === "junction" &&
        core.editing.looseEndpoint(g.original, g.selection[0].id)
          ? g.selection[0].id
          : null
      if (!g.dx && !g.dy && !g.orientations.length && g.collapseTo)
        onSelection([g.collapseTo])
      if (
        !g.dx &&
        !g.dy &&
        !g.orientations.length &&
        loose &&
        !g.keyboard &&
        !shift
      ) {
        cancel()
        startRoute({ kind: "junction", junctionId: loose })
        return
      }
      if (g.probeAnchor) {
        if (!g.dx && !g.dy && !g.keyboard && !shift) {
          const endpoint = g.original.probes.find(
            ({ id }) => id === g.probeAnchor
          )?.positive
          if (
            endpoint?.kind === "pin" ||
            (endpoint?.kind === "junction" &&
              core.editing.looseEndpoint(g.original, endpoint.junctionId))
          ) {
            cancel()
            startRoute(endpoint)
            return
          }
        }
        if (g.reconnectTo && (g.dx || g.dy)) {
          execute({
            type: "moveProbe",
            id: g.probeAnchor,
            target: g.reconnectTo,
          })
        }
        g.drag?.cancel()
        gesture.current = null
        setPreview(null)
        setHover(null)
        return
      }
      if (g.dx || g.dy || g.orientations.length) {
        try {
          if (loose && g.drag && g.reconnectTo) {
            const next = g.drag.finish({ normalize: false })
            core.editing.reconnect(next, loose, g.reconnectTo)
            execute({ type: "replace", document: next })
          } else {
            execute({
              type: "replace",
              document: g.drag
                ? g.drag.finish({ contacts: !g.wireRoute })
                : core.editing.applyCommand(g.original, {
                    type: "transform",
                    selection: g.selection,
                    dx: g.dx,
                    dy: g.dy,
                    disconnect: true,
                    orientations: g.orientations,
                  }),
            })
          }
        } catch (cause) {
          onNotice(String(cause))
        }
      }
    }
    if (g?.kind === "drag" && !g.dx && !g.dy && !g.orientations.length)
      g.drag?.cancel()
    gesture.current = null
    setPreview(null)
    setBox(null)
  }
  function selectionHit(point: Point): Hit | null {
    const hit = core.geometry.hit(document, point, camera.scale, false, frame)
    // Keep electrical contacts and probe handles available over artwork.
    if (hit && ["pin", "junction", "probe"].includes(hit.kind)) return hit
    const id =
      svg.current &&
      symbolBodyHit(
        svg.current,
        point.x * camera.scale + camera.x,
        point.y * camera.scale + camera.y,
        hit?.kind !== "wire"
      )
    return id ? { kind: "component", id } : hit
  }
  function targetAt(p: Point, ignoreProbes = false): Target {
    const hit = core.geometry.hit(
      document,
      p,
      camera.scale,
      ignoreProbes,
      frame
    )
    if (
      hit &&
      (hit.kind === "pin" ||
        (hit.kind === "junction" && "junctionId" in hit) ||
        (hit.kind === "wire" && "point" in hit))
    )
      return hit as Target
    return { kind: "point", point: snapped(p) }
  }
  function targetPoint(to: Target): Point {
    if (to.kind === "pin") return core.geometry.pin(document, to)
    if (to.kind === "wire") return to.point
    if (to.kind === "junction") return document.layout.junctions[to.junctionId]
    return to.point
  }
  function startRoute(from: Target) {
    const start = targetPoint(from)
    setCursor(start)
    setHover(start)
    setRoute({ from, points: [start], automatic: tool === "routedWire" })
  }
  function connect(to: Target, continueRouting = false) {
    if (!route) return
    const end = targetPoint(to)
    const points = [...route.points, ...routeLeg(document, route, end)]
    const placed = execute({
      type: "connect",
      from: route.from,
      to,
      bends: points.slice(1, -1),
    })
    if (continueRouting) {
      if (placed === true) wireContinuation.current = end
    } else setRoute(null)
  }
  function componentClick(id: string, point: Point) {
    const kind = document.electrical.components.find((c) => c.id === id)?.kind
    // Switch operation takes priority over double-click property editing.
    if (core.catalog.switchKind(kind || "") || kind === "logicInput" || kind === "busInput") {
      lastBodyClick.current = null
      onToggleComponent(id)
      return
    }
    const prior = lastBodyClick.current
    if (
      prior &&
      prior.id === id &&
      Date.now() - prior.time < 450 &&
      Math.hypot(point.x - prior.x, point.y - prior.y) < 8
    ) {
      cancel()
      if (kind === "subcircuit") onOpenSheet(id)
      else onEdit({ kind: "component", id })
      return
    }
    lastBodyClick.current = { id, time: Date.now(), x: point.x, y: point.y }
  }
  function commitDrawing(drawing: Drawing) {
    const id = execute({
      type: "addDrawing",
      drawing: { ...drawing, id: crypto.randomUUID() },
    })
    setDrawingDraft(null)
    if (typeof id === "string") onSelection([{ kind: "drawing", id }])
    return id
  }
  function finishPolygon() {
    if (drawingDraft?.kind === "polygon" && drawingDraft.points.length >= 3)
      commitDrawing(drawingDraft)
    else onNotice("A polygon needs at least three points")
  }
  function beginDrawingHandle(
    drawing: Drawing,
    index: number,
    event: PointerEvent<SVGCircleElement>
  ) {
    if (tool !== "select" || event.button !== 0 || spacePan.current) return
    event.preventDefault()
    event.stopPropagation()
    svg.current?.focus()
    svg.current?.setPointerCapture(event.pointerId)
    gesture.current = {
      kind: "drawingVertex",
      drawing: structuredClone(drawing),
      index,
    }
  }
  function beginSheetHandle(component: Component, handle: SheetHandle, event: PointerEvent<SVGElement>) {
    if (event.button !== 0 || spacePan.current || gesture.current) return
    event.preventDefault()
    event.stopPropagation()
    svg.current?.focus()
    svg.current?.setPointerCapture(event.pointerId)
    lastBodyClick.current = null
    setHover(null)
    gesture.current = { kind: "sheetLayout", component, handle,
      origin: world(local(event.clientX, event.clientY)) }
  }
  function sheetChange(gesture: Extract<Gesture, { kind: "sheetLayout" }>, point: Point) {
    const pose = document.layout.components[gesture.component.id]
    if (!pose) return
    return sheetLayoutChange(gesture.component, pose, gesture.handle, {
      x: point.x - gesture.origin.x, y: point.y - gesture.origin.y,
    })
  }
  function finishSheet(origin: Point, end: Point) {
    setSheetOrigin(null)
    if (origin.x === end.x || origin.y === end.y) return
    const sheet = drawnSheet(origin, end)
    const circuit = { ...core.document.empty(), title: "Sheet", simulation: { ...document.simulation } }
    const id = execute({ type: "addComponent", kind: "subcircuit", ...sheet.origin, rotation: 0,
      subcircuit: { columns: sheet.columns, rows: sheet.rows, ports: [], circuit },
    })
    changeTool("select")
    if (typeof id === "string") onSelection([{ kind: "component", id }])
  }
  function down(e: PointerEvent<SVGSVGElement>) {
    e.currentTarget.focus()
    const screen = local(e.clientX, e.clientY),
      p = world(screen)
    clientPointer.current = { x: e.clientX, y: e.clientY }
    pointer.current = screen
    setCrosshairPointer(e.pointerType === "touch" ? null : screen)
    setCursor(snapped(p))
    if (e.button === 2 || pressedPush.current) return
    if (gesture.current?.kind === "drag" && gesture.current.keyboard) {
      if (e.button === 0) {
        updateDragPosition(gesture.current, p)
        finish()
      }
      return
    }
    if (isPanStart(e.button, tool, spacePan.current)) {
      e.preventDefault()
      e.currentTarget.setPointerCapture(e.pointerId)
      gesture.current = { kind: "pan", origin: screen, camera }
      return
    }
    if (e.button !== 0) return
    if (tool === "hierarchicalSheet") {
      e.preventDefault()
      const origin = snapped(p)
      gesture.current = { kind: "drawSheet", origin }
      setSheetOrigin(origin)
      e.currentTarget.setPointerCapture(e.pointerId)
      return
    }
    if (tool.startsWith("draw:")) {
      e.preventDefault()
      const shape = tool.slice(5) as DrawingKind,
        point = snapped(p)
      if (shape === "text") {
        const id = commitDrawing(
          makeDrawing("text", point, point, drawingStyle)
        )
        changeTool("select")
        if (typeof id === "string") onEdit({ kind: "drawing", id })
      } else if (shape === "polygon") {
        if (drawingDraft?.kind === "polygon") {
          if (
            drawingDraft.points.length >= 3 &&
            core.geometry.distance(point, drawingDraft.points[0]) < 1
          )
            finishPolygon()
          else if (
            !drawingDraft.points.some(
              (last, i) =>
                i === drawingDraft.points.length - 1 &&
                core.geometry.distance(last, point) < 1
            )
          )
            setDrawingDraft({
              ...drawingDraft,
              points: [...drawingDraft.points, point],
            })
        } else
          setDrawingDraft({
            ...makeDrawing("polygon", point, point, drawingStyle),
            points: [point],
          })
      } else {
        gesture.current = { kind: "drawing", origin: point, shape }
        setDrawingDraft(makeDrawing(shape, point, point, drawingStyle))
        e.currentTarget.setPointerCapture(e.pointerId)
      }
      return
    }
    if (placement) {
      place(p)
      return
    }
    const hit = selectionHit(p)
    if (
      tool === "select" &&
      !e.shiftKey &&
      hit?.kind === "component" &&
      core.catalog.momentary(
        document.electrical.components.find(
          (component) => component.id === hit.id
        )
      )
    ) {
      onSelection([{ kind: "component", id: hit.id }])
      pressedPush.current = hit.id
      setPressedSwitch(hit.id)
      onPressComponent(hit.id)
      e.currentTarget.setPointerCapture(e.pointerId)
      return
    }
    if (tool === "probe") {
      const endpoint = targetAt(p)
      if (endpoint.kind !== "point") onAddProbe(endpoint)
      else onNotice("Place the voltage probe on a wire, pin or junction.")
      return
    }
    if (route) {
      const endpoint = targetAt(p, true)
      const last = route.lastClick
      const time = performance.now()
      if (
        endpoint.kind !== "point" ||
        (last &&
          time - last.time < 450 &&
          Math.hypot(screen.x - last.x, screen.y - last.y) < 8)
      )
        connect(endpoint)
      else {
        setHover(null)
        setRoute({
          from: route.from,
          automatic: route.automatic,
          points: [...route.points, ...routeLeg(document, route, endpoint.point)],
          lastClick: { ...screen, time },
        })
      }
      return
    }
    if (tool === "wire" || tool === "routedWire") {
      const endpoint = targetAt(p, true)
      if (endpoint.kind !== "point") startRoute(endpoint)
      else onNotice("Start a wire on a pin, junction or existing wire.")
      return
    }
    if (hit?.kind === "pin") {
      startRoute(hit)
      return
    }
    if (tool !== "select") return
    e.currentTarget.setPointerCapture(e.pointerId)
    const entity = entityFromHit(hit)
    if (entity) {
      const exists = selection.some(
        (s) => s.kind === entity.kind && s.id === entity.id
      )
      const chosen = e.shiftKey
        ? exists
          ? selection.filter(
              (s) => s.kind !== entity.kind || s.id !== entity.id
            )
          : [...selection, entity]
        : exists
          ? selection
          : [entity]
      onSelection(chosen)
      if (!e.shiftKey || !exists)
        startDrag(
          p,
          chosen,
          false,
          false,
          hit?.kind === "wire" && "segment" in hit
            ? { wireId: hit.id, segment: hit.segment }
            : undefined,
          !e.shiftKey && exists && selection.length > 1 ? entity : undefined
        )
    } else {
      if (!e.shiftKey) onSelection([])
      gesture.current = {
        kind: "box",
        origin: p,
        prior: e.shiftKey ? selection : [],
      }
      setBox({ a: p, b: p })
    }
  }
  function move(e: PointerEvent<SVGSVGElement>) {
    const screen = local(e.clientX, e.clientY),
      p = world(screen)
    clientPointer.current = { x: e.clientX, y: e.clientY }
    pointer.current = screen
    setCrosshairPointer(e.pointerType === "touch" ? null : screen)
    const gridPoint = snapped(p)
    setCursor(gridPoint)
    const g = gesture.current
    if (tool === "hierarchicalSheet" && g?.kind !== "pan") return
    if (g?.kind === "sheetLayout") {
      const change = sheetChange(g, p)
      const key = JSON.stringify(change)
      if (key === g.previewKey) return
      g.previewKey = key
      if (!change) setPreview(null)
      else {
        const draft = structuredClone(document)
        core.editing.setSheetLayout(draft, g.component.id, change.layout, change.offset)
        setPreview(draft)
      }
      return
    }
    if (g?.kind === "drawing") {
      setDrawingDraft(makeDrawing(g.shape, g.origin, gridPoint, drawingStyle))
      return
    }
    if (g?.kind === "drawingVertex") {
      const draft = structuredClone(document)
      const index =
        draft.layout.drawings?.findIndex((item) => item.id === g.drawing.id) ??
        -1
      if (index >= 0)
        draft.layout.drawings![index] = moveDrawingPoint(
          g.drawing,
          g.index,
          gridPoint
        )
      setPreview(draft)
      return
    }
    if (tool.startsWith("draw:")) {
      setHover(null)
      return
    }
    if (g?.kind === "pan")
      setCamera({
        ...camera,
        x: g.camera.x + screen.x - g.origin.x,
        y: g.camera.y + screen.y - g.origin.y,
      })
    if (g?.kind === "box") setBox({ a: g.origin, b: p })
    if (g?.kind === "drag") updateDragPosition(g, p)
    else if (!g && placement?.kind === "probe") {
      const endpoint = targetAt(p, true)
      const tip = targetPoint(endpoint)
      setPlacement({ ...placement, tip })
      setHover(endpoint.kind === "point" ? null : tip)
    } else if (!g && !placement && !pressedPush.current) {
      if (route) {
        setRoute((draft) => {
          if (!draft) return draft
          const start = snapped(draft.points.at(-1)!)
          const dx = Math.abs(gridPoint.x - start.x)
          const dy = Math.abs(gridPoint.y - start.y)
          // Keep the initial direction until the leg is placed or retraced.
          const firstAxis =
            dx || dy ? (draft.firstAxis ?? (dx >= dy ? "x" : "y")) : undefined
          return firstAxis === draft.firstAxis ? draft : { ...draft, firstAxis }
        })
      }
      const endpoint = targetAt(p, !!route || tool === "wire" || tool === "routedWire")
      setHover(endpoint.kind === "point" ? null : targetPoint(endpoint))
    } else setHover(null)
  }
  function updateDragPosition(g: Extract<Gesture, { kind: "drag" }>, p: Point) {
    const symbolMove =
      g.keyboard && g.selection.some(({ kind }) => kind === "component")
    g.dx = symbolMove
      ? core.geometry.snap(p.x) - g.origin.x
      : core.geometry.snap(p.x - g.origin.x)
    g.dy = symbolMove
      ? core.geometry.snap(p.y) - g.origin.y
      : core.geometry.snap(p.y - g.origin.y)
    if (g.probeAnchor) {
      const to = targetAt(p, true)
      g.reconnectTo = to.kind === "point" ? undefined : to
      const next = structuredClone(g.original)
      const probe = next.probes.find(({ id }) => id === g.probeAnchor)!
      if (g.reconnectTo) core.editing.retargetProbe(next, g.probeAnchor, to)
      else {
        const id = "__probe_preview__"
        next.electrical.junctions.push({ id })
        next.layout.junctions[id] = snapped(p)
        probe.positive = { kind: "junction", junctionId: id }
      }
      setHover(g.reconnectTo ? targetPoint(to) : null)
      setPreview(next)
      return
    }
    const item = g.selection.length === 1 ? g.selection[0] : null
    const loose =
      item?.kind === "junction" &&
      core.editing.looseEndpoint(g.original, item.id)
    if (loose && g.drag && (g.dx || g.dy)) {
      g.reconnectTo =
        core.editing.reconnectTarget(g.original, item.id, p, camera.scale) ||
        undefined
      const origin = g.original.layout.junctions[item.id]
      const end = g.reconnectTo ? targetPoint(g.reconnectTo) : snapped(p)
      setHover(g.reconnectTo ? end : null)
      setPreview(g.drag.update(end.x - origin.x, end.y - origin.y))
      return
    }
    g.reconnectTo = undefined
    setHover(null)
    updateDragPreview(g)
  }
  function updateDragPreview(g: Extract<Gesture, { kind: "drag" }>) {
    if (g.drag) {
      setPreview(g.drag.update(g.dx, g.dy))
      return
    }
    const draft = structuredClone(g.original)
    core.editing.transformSelection(
      draft,
      new Set(g.selection.map(({ kind, id }) => core.geometry.token(kind, id))),
      g.dx,
      g.dy,
      { disconnect: g.detached, orientations: g.orientations }
    )
    setPreview(draft)
  }
  function orient(operation: Orientation) {
    if (placement?.kind === "probe") return
    if (placement?.kind === "component") {
      const next = { ...placement }
      if ("axis" in operation) core.geometry.flipPose(next, operation.axis)
      else next.rotation = (next.rotation + operation.rotate + 360) % 360
      setPlacement(next)
      return
    }
    if (placement?.kind === "paste") {
      setPlacement({
        ...placement,
        orientations: [...placement.orientations, operation],
      })
      return
    }
    const g = gesture.current
    if (g) {
      if (g.kind !== "drag" || !g.keyboard || g.wireRoute) return
      g.drag?.cancel()
      g.drag = undefined
      g.detached = true
      g.orientations.push(operation)
      updateDragPreview(g)
      return
    }
    const chosen = selectForCommand()
    if (chosen.some(({ kind }) => kind === "component" || kind === "drawing"))
      execute({
        type: "transform",
        selection: chosen,
        orientations: [operation],
      })
  }
  const routePoints = route
    ? [...route.points, ...routeLeg(document, route, hover ?? cursor)]
    : []
  const crossing = box !== null && box.b.x < box.a.x
  const componentDefinition =
    placement?.kind === "component"
      ? core.catalog.placementDefinitions[placement.symbol]
      : undefined
  const placePose =
    placement?.kind === "component"
      ? core.geometry.placementPose(
          componentDefinition?.kind || placement.symbol,
          cursor,
          placement.rotation,
          placement.mirror
        )
      : null
  const previewComponent: Component | null = componentDefinition
    ? {
        id: "placement-preview",
        kind:
          placement?.kind === "component"
            ? componentDefinition.kind || placement.symbol
            : "",
        parameters: placement?.kind === "component" && placement.subcircuit
          ? placement.subcircuit
          : componentDefinition.parameters,
      }
    : null
  const crosshairWorld = crosshairPointer
    ? snapped(world(crosshairPointer))
    : null
  const crosshairScreen = crosshairWorld
    ? {
        x: crosshairWorld.x * camera.scale + camera.x,
        y: crosshairWorld.y * camera.scale + camera.y,
      }
    : null
  const sheetCursor =
    tool === "pan"
      ? "circuit-cursor-pan"
      : tool === "probe" || placement?.kind === "probe"
        ? "circuit-cursor-probe"
        : tool === "wire" || tool === "routedWire" || route
          ? "circuit-cursor-wire"
          : tool === "hierarchicalSheet" ? "cursor-crosshair" : ""
  const selectedSheet = tool === "select" && !placement && !route && selection.length === 1 && selection[0].kind === "component"
    ? shown.electrical.components.find(({ id, kind }) => id === selection[0].id && kind === "subcircuit")
    : undefined
  const sheetDraft = sheetOrigin && drawnSheet(sheetOrigin, cursor)
  const selectedDrawing =
    selection.length === 1 && selection[0].kind === "drawing"
      ? shown.layout.drawings?.find((item) => item.id === selection[0].id)
      : undefined
  const drawingPreview =
    drawingDraft?.kind === "polygon"
      ? { ...drawingDraft, points: [...drawingDraft.points, cursor] }
      : drawingDraft
  async function saveImage(format: "svg" | "png") {
    if (!svg.current || !onExportImage) return
    const previousSelection = selection
    onSelection([])
    setHover(null)
    try {
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => resolve())
      )
      if (svg.current)
        onExportImage(
          await circuitImage(svg.current, document.title, format),
          format
        )
    } catch (cause) {
      ;(onExportError ?? onNotice)(String(cause))
    } finally {
      onSelection(previousSelection)
    }
  }
  return (
    <>
      {styleOpen && (
        <DrawingProperties
          title="New drawing appearance"
          styleOnly
          drawing={{
            ...makeDrawing(
              "text",
              { x: 0, y: 0 },
              { x: 100, y: 100 },
              drawingStyle
            ),
            ...drawingStyle,
          }}
          onClose={() => setStyleOpen(false)}
          onApply={(drawing) => {
            setDrawingStyle({
              stroke: drawing.stroke,
              fill: drawing.fill,
              strokeWidth: drawing.strokeWidth,
              strokeStyle: drawing.strokeStyle,
              fontSize: drawing.fontSize,
            })
            setStyleOpen(false)
          }}
        />
      )}
      <div className="flex min-h-9 items-center gap-3 border-b px-2 py-1">
        <Menubar className="h-8 rounded-none border-0 p-0">
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent className="w-max">
              <MenubarItem onClick={onNewDocument}>New circuit</MenubarItem>
              <MenubarItem
                aria-keyshortcuts="Control+O Meta+O"
                onClick={onOpenDocument}
              >
                Open from file…
                <MenubarShortcut>Ctrl/⌘ O</MenubarShortcut>
              </MenubarItem>
              <MenubarItem onClick={onOpenLink}>Open from link…</MenubarItem>
              {onImportFalstad && (
                <MenubarItem onClick={onImportFalstad}>Import Falstad…</MenubarItem>
              )}
              <MenubarSeparator />
              <MenubarItem onClick={onImportSheet}>Import Sheet…</MenubarItem>
              <MenubarItem onClick={onOpenSheetLibrary}>Sheet Library…</MenubarItem>
              <MenubarItem onClick={onSaveSheetToLibrary}>Save Sheet to Library…</MenubarItem>
              <MenubarSeparator />
              <MenubarItem
                aria-keyshortcuts="Control+S Meta+S"
                onClick={onSaveDocument}
              >
                Save to file…
                <MenubarShortcut>Ctrl/⌘ S</MenubarShortcut>
              </MenubarItem>
              <MenubarItem onClick={onShareDocument}>Save to link…</MenubarItem>
              <MenubarItem onClick={() => void saveImage("svg")}>
                Save to SVG…
              </MenubarItem>
              <MenubarItem onClick={() => void saveImage("png")}>
                Save to PNG…
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem onClick={onRecoverDocument}>
                Recover a circuit…
              </MenubarItem>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Open example</MenubarSubTrigger>
                <MenubarSubContent>
                  {exampleNames.map((name) => (
                    <MenubarItem key={name} onClick={() => onLoadExample(name)}>
                      {name}
                    </MenubarItem>
                  ))}
                </MenubarSubContent>
              </MenubarSub>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent className="w-max">
              <MenubarItem
                aria-keyshortcuts="Control+Z Meta+Z"
                disabled={!canUndo}
                onClick={() => changeHistory(undo)}
              >
                Undo
                <MenubarShortcut>Ctrl/⌘ Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="Control+Shift+Z Meta+Shift+Z"
                disabled={!canRedo}
                onClick={() => changeHistory(redo)}
              >
                Redo
                <MenubarShortcut>Ctrl/⌘ ⇧ Z</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem
                aria-keyshortcuts="U"
                disabled={
                  !canExpandSelection ||
                  !!route ||
                  !!placement ||
                  !!drawingDraft
                }
                onClick={expandSheetSelection}
              >
                Expand Selection
                <MenubarShortcut>U</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="Control+C Meta+C"
                disabled={!selection.length}
                onClick={copyItems}
              >
                Copy
                <MenubarShortcut>Ctrl/⌘ C</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="Control+V Meta+V"
                disabled={!clipboard || !!placement || !!route}
                onClick={pasteItems}
              >
                Paste
                <MenubarShortcut>Ctrl/⌘ V</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="Control+D Meta+D"
                disabled={!selection.length}
                onClick={duplicateItems}
              >
                Duplicate
                <MenubarShortcut>Ctrl/⌘ D</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem
                aria-keyshortcuts="M"
                disabled={!selection.length}
                onClick={() => beginTransform(true)}
              >
                Move
                <MenubarShortcut>M</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="G"
                disabled={!selection.length}
                onClick={() => beginTransform(false)}
              >
                Drag connected
                <MenubarShortcut>G</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="R"
                disabled={!selection.length}
                onClick={() => orient({ rotate: -90 })}
              >
                Rotate
                <MenubarShortcut>R</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="X"
                disabled={!selection.length}
                onClick={() => orient({ axis: "x" })}
              >
                Flip X
                <MenubarShortcut>X</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="Y"
                disabled={!selection.length}
                onClick={() => orient({ axis: "y" })}
              >
                Flip Y
                <MenubarShortcut>Y</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="Delete Backspace"
                disabled={!selection.length}
                onClick={removeSelection}
              >
                Delete
                <MenubarShortcut>Delete</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent className="w-max">
              <MenubarItem aria-keyshortcuts="Plus =" onClick={() => zoom(1.2)}>
                Zoom in
                <MenubarShortcut>+</MenubarShortcut>
              </MenubarItem>
              <MenubarItem aria-keyshortcuts="-" onClick={() => zoom(1 / 1.2)}>
                Zoom out
                <MenubarShortcut>−</MenubarShortcut>
              </MenubarItem>
              <MenubarItem aria-keyshortcuts="0" onClick={fit}>
                Fit circuit
                <MenubarShortcut>0</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Grid</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarRadioGroup
                    value={gridMode}
                    onValueChange={onGridModeChange}
                  >
                    <MenubarRadioItem value="off" closeOnClick>
                      Off
                    </MenubarRadioItem>
                    <MenubarRadioItem value="dots" closeOnClick>
                      Dots
                    </MenubarRadioItem>
                    <MenubarRadioItem value="lines" closeOnClick>
                      Lines
                    </MenubarRadioItem>
                  </MenubarRadioGroup>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSub>
                <MenubarSubTrigger>Cursor crosshairs</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarRadioGroup
                    value={crosshairMode}
                    onValueChange={setCrosshairMode}
                  >
                    <MenubarRadioItem value="off" closeOnClick>
                      Off
                    </MenubarRadioItem>
                    <MenubarRadioItem value="small" closeOnClick>
                      Small
                    </MenubarRadioItem>
                    <MenubarRadioItem value="full" closeOnClick>
                      Full sheet
                    </MenubarRadioItem>
                  </MenubarRadioGroup>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Scope rendering</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarRadioGroup
                    value={scopeRendering}
                    onValueChange={onScopeRenderingChange}
                  >
                    <MenubarRadioItem value="stepped">
                      Stepped columns
                    </MenubarRadioItem>
                    <MenubarRadioItem value="smooth">
                      Smooth lines
                    </MenubarRadioItem>
                  </MenubarRadioGroup>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>LED glow</MenubarSubTrigger>
                <MenubarSubContent>
                  <LedGlowControl value={ledGlow} onChange={setLedGlow} />
                </MenubarSubContent>
              </MenubarSub>
              <MenubarCheckboxItem
                checked={showWireVoltage}
                onCheckedChange={setShowWireVoltage}
              >
                Show wire voltage colours
              </MenubarCheckboxItem>
              <MenubarCheckboxItem
                checked={showSymbolVoltage}
                onCheckedChange={onShowSymbolVoltageChange}
              >
                Show symbol voltage colours
              </MenubarCheckboxItem>
              <MenubarCheckboxItem
                checked={showWireCurrent}
                onCheckedChange={setShowWireCurrent}
              >
                Show current dots
              </MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Developer</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarCheckboxItem
                    checked={showSelectionHitboxes}
                    onCheckedChange={setShowSelectionHitboxes}
                  >
                    Show selection hitboxes
                  </MenubarCheckboxItem>
                </MenubarSubContent>
              </MenubarSub>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Tools</MenubarTrigger>
            <MenubarContent>
              {[
                { id: "select", label: "Select", shortcut: "1" },
                { id: "wire", label: "Wire", shortcut: "W" },
                { id: "pan", label: "Pan", shortcut: "H" },
                { id: "probe", label: "Probe", shortcut: "P" },
              ].map(({ id, label, shortcut }) => (
                <MenubarItem
                  key={id}
                  aria-keyshortcuts={shortcut}
                  onClick={() => {
                    changeTool(id)
                    svg.current?.focus()
                  }}
                >
                  {label}
                  {shortcut && <MenubarShortcut>{shortcut}</MenubarShortcut>}
                </MenubarItem>
              ))}
              <MenubarSeparator />
              <MenubarItem onClick={onOpenBode}>Bode plot…</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Draw</MenubarTrigger>
            <MenubarContent>
              {drawingTools.map(({ kind, label }) => (
                <MenubarItem
                  key={kind}
                  onClick={() => {
                    changeTool(`draw:${kind}`)
                    onNotice(
                      kind === "polygon"
                        ? "Click vertices; Enter or double-click to finish; Esc cancels"
                        : kind === "text"
                          ? "Click to place text"
                          : "Drag to draw; Esc cancels"
                    )
                    requestAnimationFrame(() => svg.current?.focus())
                  }}
                >
                  {label}
                </MenubarItem>
              ))}
              <MenubarSeparator />
              {selectedDrawing && (
                <MenubarItem
                  onClick={() =>
                    onEdit({ kind: "drawing", id: selectedDrawing.id })
                  }
                >
                  Selected drawing appearance…
                </MenubarItem>
              )}
              <MenubarItem onClick={() => setStyleOpen(true)}>
                New drawing appearance…
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <ComponentMenu
            open={componentMenuOpen}
            position={componentMenuPosition}
            onOpenChange={(open) => {
              if (open) {
                cancel()
                setComponentMenuPosition(null)
              }
              setComponentMenuOpen(open)
            }}
            onChoose={(choice) => {
              if (choice.startsWith("subcircuit-preset:")) {
                const preset = core.falstad.builtinSubcircuit(choice.slice("subcircuit-preset:".length))
                beginPlacement("subcircuit", preset)
                setComponentMenuOpen(false)
                requestAnimationFrame(() => svg.current?.focus())
                return
              }
              if (
                choice === "wire" ||
                choice === "routedWire" ||
                choice === "select" ||
                choice === "probe" || choice === "hierarchicalSheet"
              )
                changeTool(choice)
              else beginPlacement(choice)
              setComponentMenuOpen(false)
              requestAnimationFrame(() => svg.current?.focus())
            }}
          />
          <FalstadExampleMenu onOpen={onLoadFalstadExample} />
        </Menubar>
        {tool === "hierarchicalSheet" && (
          <span role="status" className="text-xs">Drag to draw a sheet · Esc cancels</span>
        )}
        {placement?.kind === "component" && placement.once && (
          <span role="status" className="text-xs">Click to place the sheet · Esc cancels</span>
        )}
        {tool.startsWith("draw:") && (
          <span role="status" className="text-xs">
            {tool === "draw:polygon"
              ? "Click vertices · Enter or double-click to finish · Esc cancels"
              : tool === "draw:text"
                ? "Click to place text · Esc cancels"
                : "Drag to draw · Esc cancels"}
          </span>
        )}
        {(tool === "wire" || tool === "routedWire" || route) && (
          <span role="status" className="text-xs">
            {route
              ? `W places the wire and continues · click to add a bend or attach${route.automatic ? "" : " · / switches bend direction"} · Enter or double-click to finish · Esc cancels`
              : "Press W or click a pin, wire or junction to start · Esc cancels"}
          </span>
        )}
        {placement && (
          <span role="status" className="text-xs">
            {placement.kind === "probe"
              ? "Click a wire, pin or junction to place the probe · Esc cancels"
              : "Click to place · R rotates · X/Y flips · Esc cancels"}
          </span>
        )}
      </div>
      <MenubarMenu
        open={!!itemMenu}
        onOpenChange={(open) => {
          if (!open) setItemMenu(null)
        }}
      >
        <MenubarContent
          className="w-max"
          anchor={
            itemMenu
              ? {
                  getBoundingClientRect: () =>
                    new DOMRect(itemMenu.x, itemMenu.y, 0, 0),
                }
              : undefined
          }
          alignOffset={0}
          sideOffset={0}
          finalFocus={() => {
            svg.current?.focus()
            return false
          }}
        >
          <MenubarItem
            aria-keyshortcuts="E"
            disabled={
              itemMenu?.entity.kind !== "component" &&
              itemMenu?.entity.kind !== "probe"
            }
            onClick={() => itemMenu && onEdit(itemMenu.entity)}
          >
            Edit
            <MenubarShortcut>E</MenubarShortcut>
          </MenubarItem>
          {itemMenu?.entity.kind === "component" && document.electrical.components.some(({ id, kind }) => id === itemMenu.entity.id && kind === "subcircuit") && (
            <MenubarItem onClick={() => onInspectSubcircuit(itemMenu.entity.id)}>Inspect live</MenubarItem>
          )}
          <MenubarSeparator />
          <MenubarItem
            aria-keyshortcuts="G"
            onClick={() => beginTransform(false)}
          >
            Drag
            <MenubarShortcut>G</MenubarShortcut>
          </MenubarItem>
          <MenubarItem
            aria-keyshortcuts="M"
            onClick={() => {
              if (itemMenu?.entity.kind === "probe")
                beginProbeMove(
                  itemMenu.entity.id,
                  world(local(itemMenu.x, itemMenu.y))
                )
              else beginTransform(true)
            }}
          >
            Move
            <MenubarShortcut>M</MenubarShortcut>
          </MenubarItem>
          {itemMenu?.entity.kind !== "probe" && (
            <>
              <MenubarItem
                aria-keyshortcuts="Shift+R"
                onClick={() => orient({ rotate: 90 })}
              >
                Rotate clockwise
                <MenubarShortcut>⇧ R</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="R"
                onClick={() => orient({ rotate: -90 })}
              >
                Rotate counterclockwise
                <MenubarShortcut>R</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="X"
                onClick={() => orient({ axis: "x" })}
              >
                Flip X
                <MenubarShortcut>X</MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                aria-keyshortcuts="Y"
                onClick={() => orient({ axis: "y" })}
              >
                Flip Y
                <MenubarShortcut>Y</MenubarShortcut>
              </MenubarItem>
            </>
          )}
          <MenubarSeparator />
          <MenubarItem aria-keyshortcuts="Control+C Meta+C" onClick={copyItems}>
            Copy
            <MenubarShortcut>Ctrl/⌘ C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem
            onClick={() => {
              if (copyItems()) removeSelection()
            }}
          >
            Cut
          </MenubarItem>
          <MenubarItem
            aria-keyshortcuts="Control+D Meta+D"
            onClick={duplicateItems}
          >
            Duplicate
            <MenubarShortcut>Ctrl/⌘ D</MenubarShortcut>
          </MenubarItem>
          <MenubarItem
            aria-keyshortcuts="Delete Backspace"
            onClick={removeSelection}
          >
            Delete
            <MenubarShortcut>Delete</MenubarShortcut>
          </MenubarItem>
          {itemMenu?.entity.kind === "drawing" && (
            <MenubarItem
              aria-keyshortcuts="E"
              onClick={() => {
                if (itemMenu) onEdit(itemMenu.entity)
              }}
            >
              Drawing appearance…
              <MenubarShortcut>E</MenubarShortcut>
            </MenubarItem>
          )}
          {itemMenu?.entity.kind === "component" &&
            (() => {
              const component = document.electrical.components.find(
                ({ id }) => id === itemMenu.entity.id
              )
              if (!component) return null
              const pins = Object.keys(core.catalog.componentPins(component))
              const widths = core.geometry.busConnections(document).widths
              const scalarPins = pins.filter((pinId) => !widths.has(core.geometry.referenceKey({ kind: "pin", componentId: component.id, pinId })))
              return (
                <>
                  <MenubarSeparator />
                  <MenubarItem onClick={() => onConfigureSlider(component.id)}>
                    Add property slider…
                  </MenubarItem>
                  {!!pins.length && (
                    <MenubarSub>
                      <MenubarSubTrigger>Add to scope</MenubarSubTrigger>
                      <MenubarSubContent>
                        {core.catalog.simulationModels[component.kind]?.sign !=
                          null && (
                          <MenubarItem
                            onClick={() =>
                              onPlotComponent(component.id, undefined, "current")
                            }
                          >
                            Current through component
                          </MenubarItem>
                        )}
                        {!['ground', 'subcircuit'].includes(component.kind) && (
                          <MenubarItem onClick={() => onPlotComponent(component.id, undefined, "power")}>
                            Component power
                          </MenubarItem>
                        )}
                        {['lamp', 'memristor', 'ohmmeter'].includes(component.kind) && (
                          <MenubarItem onClick={() => onPlotComponent(component.id, undefined, "resistance")}>
                            Resistance
                          </MenubarItem>
                        )}
                        {['capacitor', 'polarizedCapacitor'].includes(component.kind) && (
                          <MenubarItem onClick={() => onPlotComponent(component.id, undefined, "charge")}>
                            Capacitor charge
                          </MenubarItem>
                        )}
                        {!!scalarPins.length && component.kind !== "ground" && (
                          <MenubarSub>
                            <MenubarSubTrigger>Terminal current</MenubarSubTrigger>
                            <MenubarSubContent>
                              {scalarPins.map((pin) => (
                                <MenubarItem key={pin} onClick={() => onPlotComponent(component.id, pin, "current")}>
                                  Into pin {pin}
                                </MenubarItem>
                              ))}
                            </MenubarSubContent>
                          </MenubarSub>
                        )}
                        {pins.length >= 2 && (
                          <MenubarItem
                            onClick={() => onPlotComponent(component.id)}
                          >
                            Voltage across {pins[0]} → {pins[1]}
                          </MenubarItem>
                        )}
                        {pins.map((pin) => (
                          <MenubarItem
                            key={pin}
                            onClick={() => onPlotComponent(component.id, pin)}
                          >
                            Pin {pin} voltage to ground
                          </MenubarItem>
                        ))}
                      </MenubarSubContent>
                    </MenubarSub>
                  )}
                </>
              )
            })()}
          {itemMenu?.entity.kind === "wire" && onWireDisplay && (
            <>
              <MenubarSeparator />
              {(menuBus ? [
                ["showBusValue", "Show decimal value"], ["showBusHex", "Show hexadecimal value"],
              ] as const : [
                ["showVoltage", "Show voltage"], ["showCurrent", "Show current"],
              ] as const).map(([field, label]) => (
                <MenubarCheckboxItem
                  key={field}
                  checked={!!document.layout.wires[itemMenu.entity.id]?.[field]}
                  onCheckedChange={(value) =>
                    onWireDisplay(
                      selection.some(
                        (s) => s.kind === "wire" && s.id === itemMenu.entity.id
                      )
                        ? selection
                            .filter((s) => s.kind === "wire")
                            .map((s) => s.id)
                        : [itemMenu.entity.id],
                      field,
                      value
                    )
                  }
                >
                  {label}
                </MenubarCheckboxItem>
              ))}
            </>
          )}
          {itemMenu?.entity.kind === "wire" && !menuBus && (
            <MenubarItem onClick={() => onPlotWireCurrent(itemMenu.entity.id)}>
              Add current to scope
            </MenubarItem>
          )}
          {menuWireId && menuBus && (
            <MenubarItem onClick={() => onInspectBus(menuWireId)}>Inspect bus bits…</MenubarItem>
          )}
          {itemMenu && !menuBus && ["wire", "junction"].includes(itemMenu.entity.kind) && (
            <>
              <MenubarSeparator />
              <MenubarItem onClick={() => onAddProbe(itemMenu.target)}>
                Add voltage probe
              </MenubarItem>
              <MenubarItem onClick={() => onPlotVoltage(itemMenu.target)}>
                Add voltage to scope
              </MenubarItem>
            </>
          )}
          {itemMenu?.entity.kind === "probe" && (
            <MenubarItem onClick={() => onPlotProbe(itemMenu.entity.id)}>
              Add to scope
            </MenubarItem>
          )}
        </MenubarContent>
      </MenubarMenu>
      <svg
        ref={svg}
        tabIndex={0}
        aria-label="Circuit sheet. Select and drag. U expands selection. G moves connected, M moves detached, R rotates, X/Y flips, W starts or places a wire, L places a local label, P activates the voltage probe, and Escape cancels and clears selection."
        className={`min-h-[450px] w-full flex-1 touch-none outline-none ${sheetCursor}`}
        onContextMenu={(e) => {
          e.preventDefault()
          cancel()
          const screen = local(e.clientX, e.clientY)
          pointer.current = screen
          const point = world(screen)
          const entity = entityFromHit(selectionHit(point))
          if (!entity) return
          if (
            !selection.some(
              (item) => item.kind === entity.kind && item.id === entity.id
            )
          )
            onSelection([entity])
          setItemMenu({
            x: e.clientX,
            y: e.clientY,
            entity,
            target: targetAt(point),
          })
        }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerLeave={() => {
          setHover(null)
          setCrosshairPointer(null)
        }}
        onPointerCancel={cancel}
        onDoubleClick={(e) => {
          if (tool === "draw:polygon") {
            e.preventDefault()
            finishPolygon()
            return
          }
          if (placement || tool !== "select" || route) return
          const point = world(local(e.clientX, e.clientY))
          const hit = selectionHit(point)
          if (
            hit?.kind !== "component" &&
            hit?.kind !== "probe" &&
            hit?.kind !== "drawing"
          )
            return
          if (hit.kind === "probe" || hit.kind === "drawing") {
            e.preventDefault()
            cancel()
            onEdit(hit)
          }
        }}
        onLostPointerCapture={() => {
          if (pressedPush.current) {
            onReleaseComponent(pressedPush.current)
            pressedPush.current = null
            setPressedSwitch(null)
          }
          if (
            gesture.current &&
            !(gesture.current.kind === "drag" && gesture.current.keyboard)
          )
            cancel()
        }}
        onPointerUp={(e) => {
          if (pressedPush.current) {
            onReleaseComponent(pressedPush.current)
            pressedPush.current = null
            setPressedSwitch(null)
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              e.currentTarget.releasePointerCapture(e.pointerId)
            return
          }
          const active = gesture.current
          if (active?.kind === "drawSheet" || active?.kind === "sheetLayout") {
            const point = world(local(e.clientX, e.clientY))
            gesture.current = null
            if (active.kind === "drawSheet") finishSheet(active.origin, snapped(point))
            else {
              setPreview(null)
              const change = sheetChange(active, point)
              if (change) execute({ type: "setSheetLayout", componentId: active.component.id, ...change })
            }
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              e.currentTarget.releasePointerCapture(e.pointerId)
            return
          }
          if (active?.kind === "drawing") {
            const point = snapped(world(local(e.clientX, e.clientY)))
            gesture.current = null
            if (
              core.geometry.distance(point, active.origin) >=
                core.geometry.grid &&
              (active.shape === "line" ||
                (point.x !== active.origin.x && point.y !== active.origin.y))
            )
              commitDrawing(
                makeDrawing(active.shape, active.origin, point, drawingStyle)
              )
            else setDrawingDraft(null)
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              e.currentTarget.releasePointerCapture(e.pointerId)
            return
          }
          if (active?.kind === "drawingVertex") {
            const point = snapped(world(local(e.clientX, e.clientY)))
            gesture.current = null
            setPreview(null)
            execute({
              type: "setDrawing",
              drawing: moveDrawingPoint(active.drawing, active.index, point),
            })
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              e.currentTarget.releasePointerCapture(e.pointerId)
            return
          }
          if (active?.kind === "box") {
            const end = world(local(e.clientX, e.clientY))
            const picked = core.geometry.boxSelection(
              document,
              active.origin,
              end,
              frame,
              componentBounds
            )
            for (const { kind, id } of active.prior)
              picked.add(core.geometry.token(kind, id))
            onSelection(
              [...picked].map((token) => {
                const [kind, id] = JSON.parse(token)
                return { kind, id }
              })
            )
            cancel()
          } else if (!(
            gesture.current?.kind === "drag" && gesture.current.keyboard
          )) {
            if (
              active?.kind === "drag" &&
              !active.dx &&
              !active.dy &&
              !active.orientations.length &&
              !e.shiftKey &&
              tool === "select" &&
              (active.collapseTo ?? active.selection[0])?.kind ===
                "component" &&
              (active.collapseTo || active.selection.length === 1)
            ) {
              const point = local(e.clientX, e.clientY)
              componentClick(
                (active.collapseTo ?? active.selection[0]).id,
                point
              )
            } else if (lastBodyClick.current) {
              lastBodyClick.current = null
            }
            finish(e.shiftKey)
          }
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            e.currentTarget.releasePointerCapture(e.pointerId)
        }}
      >
        <defs>
          <pattern
            id={grid}
            width={core.geometry.grid * camera.scale}
            height={core.geometry.grid * camera.scale}
            x={camera.x}
            y={camera.y}
            patternUnits="userSpaceOnUse"
          >
            {gridMode === "lines" ? (
              <path
                d={`M${core.geometry.grid * camera.scale} 0H0V${core.geometry.grid * camera.scale}`}
                fill="none"
                stroke="currentColor"
                opacity={0.16}
              />
            ) : (
              <circle cx={0} cy={0} r={1} fill="currentColor" opacity={0.21} />
            )}
          </pattern>
        </defs>
        {gridMode !== "off" && (
          <rect width="100%" height="100%" fill={`url(#${grid})`} />
        )}
        <g
          data-circuit-content=""
          transform={`translate(${camera.x} ${camera.y}) scale(${camera.scale})`}
        >
          <DrawingLayer
            drawings={shown.layout.drawings ?? []}
            selected={selection
              .filter((item) => item.kind === "drawing")
              .map((item) => item.id)}
          />
          {drawingPreview && (
            <g data-export-ignore="" pointerEvents="none" opacity={0.65}>
              <DrawingShape drawing={drawingPreview} />
            </g>
          )}
          <WireLayer
            document={shown}
            selection={selection}
            highlighted={highlightedSource?.wires}
            frame={frame}
            showVoltage={showWireVoltage}
            showCurrent={showWireCurrent}
            running={simulationRunning}
          />
          <SymbolLayer
            ledGlow={ledGlow}
            showVoltage={showSymbolVoltage}
            running={simulationRunning}
            document={shown}
            frame={frame}
            sliderPreview={sliderPreview}
            selected={selectedComponents}
            highlighted={highlightedSource?.components}
          />
          {highlightedSource &&
            [...highlightedSource.terminals].map(([id, terminal]) => {
              const point = core.geometry.pin(shown, terminal)
              return (
                <circle
                  data-export-ignore=""
                  key={id}
                  cx={point.x}
                  cy={point.y}
                  r={5 / camera.scale}
                  fill="var(--primary)"
                  stroke="var(--background)"
                  vectorEffect="non-scaling-stroke"
                  pointerEvents="none"
                />
              )
            })}
          {selectedDrawing && tool === "select" && (
            <g data-export-ignore="">
              <DrawingHandles
                drawing={selectedDrawing}
                scale={camera.scale}
                onHandle={(index, event) =>
                  beginDrawingHandle(selectedDrawing, index, event)
                }
              />
            </g>
          )}
          {selectedSheet && (
            <SheetLayoutHandles component={selectedSheet} pose={shown.layout.components[selectedSheet.id]}
              scale={camera.scale} onHandle={(handle, event) => beginSheetHandle(selectedSheet, handle, event)} />
          )}
          {sheetDraft && (
            <rect data-export-ignore="" x={sheetDraft.x} y={sheetDraft.y} width={sheetDraft.width} height={sheetDraft.height}
              fill="var(--primary)" fillOpacity={0.1} stroke="var(--primary)" strokeWidth={1}
              vectorEffect="non-scaling-stroke" pointerEvents="none" />
          )}
          {showSelectionHitboxes && (
            <g data-export-ignore="">
              <SelectionHitboxes document={shown} scale={camera.scale} />
            </g>
          )}
          {shown.probes
            .filter(
              (probe) =>
                probe.kind === "voltage" &&
                probe.positive &&
                shown.layout.probes?.[probe.id]
            )
            .map((probe) => {
              const anchor = core.geometry.pin(shown, probe.positive!)
              const moving =
                placement?.kind === "probe" && placement.id === probe.id
              const voltage =
                frame && !moving
                  ? core.geometry.probeVoltage(shown, probe, frame)
                  : undefined
              const bounds = core.geometry.probeBounds(shown, probe, voltage)
              const display = shown.layout.probes?.[probe.id]
              const textX = (bounds.x + bounds.right) / 2
              const voltageY = bounds.bottom - 25
              // The rounded label is an inner rectangle expanded by its radius.
              // Project onto that shape to find the shortest connector.
              const radius = 12.5
              const inner = {
                x: Math.max(
                  bounds.x + radius,
                  Math.min(anchor.x, bounds.right - radius)
                ),
                y: Math.max(
                  bounds.y + radius,
                  Math.min(anchor.y, bounds.bottom - radius)
                ),
              }
              const dx = anchor.x - inner.x
              const dy = anchor.y - inner.y
              const distance = Math.hypot(dx, dy)
              const attachment =
                distance <= radius
                  ? anchor
                  : {
                      x: inner.x + (dx * radius) / distance,
                      y: inner.y + (dy * radius) / distance,
                    }
              const active = selection.some(
                (item) => item.kind === "probe" && item.id === probe.id
              )
              const { magnitude, negative } = formatProbeVoltage(
                voltage,
                display?.decimals ?? 3
              )
              const name = probe.label || "Wire"
              return (
                <g
                  key={probe.id}
                  data-export-ignore={moving ? "" : undefined}
                  transform={
                    moving
                      ? `translate(${placement.tip.x - anchor.x} ${placement.tip.y - anchor.y})`
                      : undefined
                  }
                  opacity={moving ? 0.75 : undefined}
                  pointerEvents={moving ? "none" : undefined}
                  fill="none"
                  stroke="currentColor"
                  className={active ? "text-primary" : "text-amber-500"}
                >
                  <path
                    d={`M${anchor.x} ${anchor.y}L${attachment.x} ${attachment.y}`}
                  />
                  <circle
                    cx={anchor.x}
                    cy={anchor.y}
                    r={9.375}
                    fill="currentColor"
                  />
                  <rect
                    x={bounds.x}
                    y={bounds.y}
                    width={bounds.right - bounds.x}
                    height={bounds.bottom - bounds.y}
                    rx={12.5}
                    fill="var(--background)"
                  />
                  {display?.showLabel && (
                    <text
                      x={textX}
                      y={bounds.y + 56.25}
                      fill="currentColor"
                      stroke="none"
                      fontSize={28.125}
                      className="font-mono"
                      textAnchor="middle"
                      textLength={Array.from(name).length * 16.875}
                      lengthAdjust="spacingAndGlyphs"
                    >
                      {name}
                    </text>
                  )}
                  <text
                    x={textX}
                    y={voltageY}
                    fill="currentColor"
                    stroke="none"
                    fontSize={37.5}
                    className="font-mono"
                    textAnchor="middle"
                    textLength={
                      (magnitude.length + (voltage === undefined ? 0 : 1)) *
                      22.5
                    }
                    lengthAdjust="spacingAndGlyphs"
                    aria-label={`${negative ? "−" : ""}${magnitude}`}
                  >
                    {voltage !== undefined && (
                      <tspan aria-hidden="true" fillOpacity={negative ? 1 : 0}>
                        −
                      </tspan>
                    )}
                    {magnitude}
                  </text>
                </g>
              )
            })}
          {placement?.kind === "component" && previewComponent && placePose && (
            <g
              data-export-ignore=""
              transform={`translate(${placePose.x} ${placePose.y}) rotate(${placement.rotation}) scale(${placement.mirror ? -1 : 1} 1)`}
              pointerEvents="none"
              fill="none"
              stroke="currentColor"
              strokeWidth={6.25}
              opacity={0.65}
            >
              <SymbolBody
                component={previewComponent}
                pose={placement}
                highlighted
              />
            </g>
          )}
          {hover && (
            <circle
              data-export-ignore=""
              cx={hover.x}
              cy={hover.y}
              r={10 / camera.scale}
              fill="var(--primary)"
              fillOpacity={0.1}
              stroke="var(--primary)"
              vectorEffect="non-scaling-stroke"
              pointerEvents="none"
            />
          )}
          {route && (
            <polyline
              data-export-ignore=""
              points={routePoints.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="none"
              stroke="var(--primary)"
              strokeWidth={6.25}
              strokeDasharray="15.625 9.375"
            />
          )}
          {box && (
            <rect
              data-export-ignore=""
              x={Math.min(box.a.x, box.b.x)}
              y={Math.min(box.a.y, box.b.y)}
              width={Math.abs(box.b.x - box.a.x)}
              height={Math.abs(box.b.y - box.a.y)}
              className={
                crossing
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-blue-600 dark:text-blue-400"
              }
              fill="currentColor"
              fillOpacity={0.1}
              stroke="currentColor"
              strokeDasharray={crossing ? "5 3" : undefined}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              pointerEvents="none"
            />
          )}
        </g>
        {crosshairMode !== "off" && crosshairScreen && (
          <g
            aria-hidden="true"
            pointerEvents="none"
            stroke="currentColor"
            strokeWidth={1}
            opacity={0.3}
          >
            <line
              x1={crosshairMode === "full" ? 0 : crosshairScreen.x - 20}
              x2={crosshairMode === "full" ? "100%" : crosshairScreen.x + 20}
              y1={crosshairScreen.y}
              y2={crosshairScreen.y}
            />
            <line
              x1={crosshairScreen.x}
              x2={crosshairScreen.x}
              y1={crosshairMode === "full" ? 0 : crosshairScreen.y - 20}
              y2={crosshairMode === "full" ? "100%" : crosshairScreen.y + 20}
            />
          </g>
        )}
      </svg>
    </>
  )
})
