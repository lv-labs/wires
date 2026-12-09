import { useMemo, useRef, useState } from "react"
import type { MouseEvent, PointerEvent } from "react"
import { Button } from "@/components/ui/button"
import { DrawingLayer } from "./DrawingLayer"
import { SymbolLayer } from "./SymbolLayer"
import { WireLayer } from "./WireLayer"
import { format } from "./componentValue"
import { core } from "./core"
import type {
  CircuitDocument,
  Component,
  Entity,
  Frame,
  InspectionTarget,
  Point,
} from "./core"

type Sheet = NonNullable<ReturnType<typeof core.geometry.subcircuitSheet>>
type ProbeKind = "voltage" | "current"
type Selection =
  | Extract<InspectionTarget, { kind: "wire" | "junction" }>
  | { kind: "component"; componentId: string }

export function inspectionComponentNames(document: CircuitDocument) {
  const counts = new Map<string, number>()
  return new Map(
    document.electrical.components.map((component) => {
      const name = String(
        component.kind === "subcircuit"
          ? core.document.subcircuitParameters(document, component).circuit
              .title
          : component.reference ||
              (component.kind === "labeledNode"
                ? component.parameters.name
                : core.catalog.definitions[component.kind].name)
      )
      const count = (counts.get(name) ?? 0) + 1
      counts.set(name, count)
      return [component.id, count === 1 ? name : `${name} #${count}`]
    })
  )
}

export function inspectionFrame(
  sheet: Sheet,
  source?: Frame | null
): Frame | null {
  if (!source) return null
  const ids = sheet.document.electrical.components.map(({ id, kind }) => ({
    id,
    flatId: sheet.componentId(id),
    kind,
  }))
  const ports = sheet.document.electrical.components.flatMap((part) =>
    part.kind === "subcircuit" ? Object.keys(core.catalog.componentPins(part)).map(pin => ({
      id: core.geometry.subcircuitPortId(part.id, pin),
      flatId: core.geometry.subcircuitPortId(sheet.componentId(part.id), pin),
      kind: "subcircuitPort",
    })) : []
  )
  const local = <T,>(values?: Record<string, T>, omitNetAliases = false) =>
    Object.fromEntries(
      [...ids, ...ports].flatMap(({ id, flatId, kind }) =>
        values &&
        Object.hasOwn(values, flatId) &&
        !(
          omitNetAliases &&
          ["ground", "labeledNode", "subcircuit"].includes(kind)
        )
          ? [[id, values[flatId]]]
          : []
      )
    )
  return {
    time: source.time,
    timeStep: source.timeStep,
    pinVoltages: local(source.pinVoltages),
    busVoltages: local(source.busVoltages),
    pinCurrents: local(source.pinCurrents, true),
    componentCurrents: local(source.componentCurrents),
    componentMeasurements: local(source.componentMeasurements),
  }
}

function viewBounds(document: CircuitDocument) {
  const bounds = [
    ...document.electrical.components.map((component) =>
      core.geometry.bounds(document, component)
    ),
    ...(document.layout.drawings ?? []).map(core.geometry.drawingBounds),
  ]
  const points = [
    ...bounds.flatMap(({ x, y, right, bottom }) => [
      { x, y },
      { x: right, y: bottom },
    ]),
    ...document.electrical.wires.flatMap((wire) =>
      core.geometry.route(document, wire)
    ),
    ...Object.values(document.layout.junctions),
  ]
  if (!points.length) return { x: -200, y: -150, width: 400, height: 300 }
  const edges = points.reduce(
    (box, { x, y }) => ({
      left: Math.min(box.left, x),
      right: Math.max(box.right, x),
      top: Math.min(box.top, y),
      bottom: Math.max(box.bottom, y),
    }),
    { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity }
  )
  return {
    x: edges.left - 100,
    y: edges.top - 100,
    width: edges.right - edges.left + 200,
    height: edges.bottom - edges.top + 200,
  }
}

function InspectionSchematic({
  document,
  frame,
  running,
  showSymbolVoltage,
  selected,
  onSelect,
  onOpen,
}: {
  document: CircuitDocument
  frame: Frame | null
  running: boolean
  showSymbolVoltage: boolean
  selected: Selection | null
  onSelect: (selection: Selection) => void
  onOpen: (id: string) => void
}) {
  const fit = useMemo(() => viewBounds(document), [document])
  const [view, setView] = useState<{ zoom: number; offset: Point }>({
    zoom: 1,
    offset: { x: 0, y: 0 },
  })
  const drag = useRef<{ start: Point; offset: Point; moved: boolean } | null>(
    null
  )
  const width = fit.width / view.zoom,
    height = fit.height / view.zoom
  const x = fit.x + (fit.width - width) / 2 + view.offset.x
  const y = fit.y + (fit.height - height) / 2 + view.offset.y
  const selection: Entity[] =
    selected?.kind === "wire" ? [{ kind: "wire", id: selected.wireId }] : []
  const junction =
    selected?.kind === "junction"
      ? document.layout.junctions[selected.junctionId]
      : null
  function hit(event: MouseEvent<SVGSVGElement>) {
    const matrix = event.currentTarget.getScreenCTM()
    if (!matrix) return null
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse()
    )
    return core.geometry.hit(document, point, matrix.a, true)
  }
  function finish(event: PointerEvent<SVGSVGElement>) {
    if (!drag.current || drag.current.moved) {
      drag.current = null
      return
    }
    drag.current = null
    const target = hit(event)
    if (target?.kind === "component" && "id" in target)
      onSelect({ kind: "component", componentId: target.id })
    else if (target?.kind === "pin")
      onSelect({ kind: "component", componentId: target.componentId })
    else if (target?.kind === "wire")
      onSelect({ kind: "wire", wireId: target.id })
    else if (target?.kind === "junction" && "junctionId" in target)
      onSelect(target)
  }
  return (
    <div className="relative min-h-64 min-w-0 flex-1 bg-muted/25">
      <svg
        aria-label="Live sheet schematic"
        className="absolute inset-0 size-full touch-none select-none"
        viewBox={`${x} ${y} ${width} ${height}`}
        onPointerDown={(event) => {
          if (event.button !== 0) return
          drag.current = {
            start: { x: event.clientX, y: event.clientY },
            offset: view.offset,
            moved: false,
          }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          const state = drag.current
          const scale = event.currentTarget.getScreenCTM()?.a
          if (!state || !scale) return
          const dx = event.clientX - state.start.x,
            dy = event.clientY - state.start.y
          if (!state.moved && Math.hypot(dx, dy) < 4) return
          state.moved = true
          setView((current) => ({
            ...current,
            offset: {
              x: state.offset.x - dx / scale,
              y: state.offset.y - dy / scale,
            },
          }))
        }}
        onPointerUp={finish}
        onPointerCancel={() => {
          drag.current = null
        }}
        onDoubleClick={(event) => {
          const target = hit(event)
          const id =
            target?.kind === "pin"
              ? target.componentId
              : target?.kind === "component" && "id" in target
                ? target.id
                : null
          if (
            id &&
            document.electrical.components.some(
              (component) =>
                component.id === id && component.kind === "subcircuit"
            )
          )
            onOpen(id)
        }}
      >
        <DrawingLayer drawings={document.layout.drawings ?? []} />
        <WireLayer
          document={document}
          frame={frame}
          selection={selection}
          running={running}
        />
        <SymbolLayer
          document={document}
          frame={frame}
          showVoltage={showSymbolVoltage}
          selected={
            selected?.kind === "component" ? [selected.componentId] : []
          }
          running={running}
        />
        {junction && (
          <circle
            cx={junction.x}
            cy={junction.y}
            r={13}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={4}
          />
        )}
      </svg>
      <div
        aria-label="Schematic zoom"
        className="absolute bottom-2 left-2 flex gap-1"
      >
        <Button
          variant="outline"
          size="xs"
          aria-label="Zoom out"
          disabled={view.zoom <= 0.5}
          onClick={() =>
            setView({ ...view, zoom: Math.max(0.5, view.zoom / 1.5) })
          }
        >
          −
        </Button>
        <Button
          variant="outline"
          size="xs"
          aria-label="Fit schematic"
          onClick={() => setView({ zoom: 1, offset: { x: 0, y: 0 } })}
        >
          Fit
        </Button>
        <Button
          variant="outline"
          size="xs"
          aria-label="Zoom in"
          disabled={view.zoom >= 8}
          onClick={() =>
            setView({ ...view, zoom: Math.min(8, view.zoom * 1.5) })
          }
        >
          +
        </Button>
      </div>
    </div>
  )
}

export function TerminalReadings({
  component,
  frame,
  onProbe,
}: {
  component: Component
  frame: Frame | null
  onProbe: (kind: ProbeKind, target: InspectionTarget, label: string) => void
}) {
  const ports =
    component.kind === "subcircuit"
      ? (component.parameters.ports as { label: string }[])
      : null
  return Object.keys(core.catalog.componentPins(component)).map(
    (pinId, index) => {
      const target = { kind: "pin", componentId: component.id, pinId } as const
      const label = ports?.[index]?.label ?? pinId
      const voltage = frame?.pinVoltages[component.id]?.[pinId]
      const bits = frame?.busVoltages?.[component.id]?.[pinId]
      const current = frame?.pinCurrents?.[component.id]?.[pinId]
      return (
        <section
          key={pinId}
          aria-label={`Terminal ${label}`}
          className="grid gap-1.5 border-b py-2 last:border-0"
        >
          <h4 className="text-xs font-medium">{label}</h4>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs tabular-nums">
            <span>
              Voltage{" "}
              <output aria-label={`${label} voltage`} aria-live="off">
                {bits
                  ? bits.map((bit) => format(bit, "V")).join(" · ")
                  : format(voltage ?? NaN, "V")}
              </output>
            </span>
            {current !== undefined && (
              <span>
                Current in{" "}
                <output aria-label={`${label} current`} aria-live="off">
                  {format(current, "A")}
                </output>
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1">
            {voltage !== undefined && (
              <Button
                variant="outline"
                size="xs"
                aria-label={`Plot ${label} voltage`}
                onClick={() => onProbe("voltage", target, `${label} voltage`)}
              >
                Plot voltage
              </Button>
            )}
            {current !== undefined && (
              <Button
                variant="outline"
                size="xs"
                aria-label={`Plot ${label} current`}
                onClick={() => onProbe("current", target, `${label} current`)}
              >
                Plot current
              </Button>
            )}
          </div>
        </section>
      )
    }
  )
}

export function SubcircuitInspector({
  rootTitle,
  sheet,
  crumbs,
  frame,
  running,
  showSymbolVoltage = false,
  onNavigate,
  onOpen,
  onProbe,
}: {
  rootTitle: string
  sheet: Sheet
  crumbs: string[]
  frame?: Frame | null
  running: boolean
  showSymbolVoltage?: boolean
  onNavigate: (depth: number) => void
  onOpen: (id: string) => void
  onProbe: (kind: ProbeKind, target: InspectionTarget, label: string) => void
}) {
  const { document } = sheet
  const names = useMemo(() => inspectionComponentNames(document), [document])
  const local = useMemo(() => inspectionFrame(sheet, frame), [sheet, frame])
  const [selected, setSelected] = useState<Selection | null>(null)
  const component =
    selected?.kind === "component"
      ? document.electrical.components.find(
          ({ id }) => id === selected.componentId
        )
      : undefined
  const wire =
    selected?.kind === "wire"
      ? document.electrical.wires.find(({ id }) => id === selected.wireId)
      : undefined
  const junction = selected?.kind === "junction" ? selected : undefined
  const net = wire ? ({ kind: "wire", wireId: wire.id } as const) : junction
  const endpoint = wire?.from ?? junction
  const pick = (selection: Selection) => JSON.stringify(selection)
  const netVoltage =
    endpoint && local
      ? core.geometry.probeVoltage(
          document,
          { id: "", kind: "voltage", positive: endpoint, reference: "ground" },
          local
        )
      : undefined

  return (
    <section
      aria-label="Live sheet inspection"
      className="flex min-h-[450px] min-w-0 flex-1 flex-col"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b px-3 py-2 text-xs">
        <nav
          aria-label="Instance path"
          className="flex flex-wrap items-center gap-1"
        >
          {[rootTitle, ...crumbs].map((name, depth) => (
            <div key={depth} className="flex items-center gap-1">
              {depth > 0 && (
                <span aria-hidden="true" className="text-muted-foreground">
                  /
                </span>
              )}
              {depth === crumbs.length ? (
                <span aria-current="location" className="px-2 font-medium">
                  {name}
                </span>
              ) : (
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => onNavigate(depth)}
                >
                  {name}
                </Button>
              )}
            </div>
          ))}
        </nav>
        <span className="text-muted-foreground">
          Live inspection · Read only
        </span>
        <span className="ml-auto tabular-nums">
          Simulation time{" "}
          <output aria-label="Parent simulation time" aria-live="off">
            {format(local?.time ?? NaN, "s")}
          </output>
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
        <InspectionSchematic
          document={document}
          frame={local}
          running={running}
          showSymbolVoltage={showSymbolVoltage}
          selected={selected}
          onSelect={setSelected}
          onOpen={onOpen}
        />
        <aside
          aria-label="Live readings"
          className="max-h-96 w-full overflow-auto border-t p-3 sm:max-h-none sm:w-64 sm:border-t-0 sm:border-l"
        >
          <label className="grid gap-1 text-xs font-medium">
            Inspect signal
            <select
              className="min-w-0 rounded border bg-background px-2 py-1.5 text-sm"
              value={selected ? pick(selected) : ""}
              onChange={(event) =>
                setSelected(
                  event.target.value
                    ? (JSON.parse(event.target.value) as Selection)
                    : null
                )
              }
            >
              <option value="">Select a component or net</option>
              <optgroup label="Components">
                {document.electrical.components.map(({ id }) => (
                  <option
                    key={id}
                    value={pick({ kind: "component", componentId: id })}
                  >
                    {names.get(id)}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Nets">
                {document.electrical.wires.map(({ id }, index) => (
                  <option key={id} value={pick({ kind: "wire", wireId: id })}>
                    Wire {index + 1}
                  </option>
                ))}
                {document.electrical.junctions.map(({ id }, index) => (
                  <option
                    key={id}
                    value={pick({ kind: "junction", junctionId: id })}
                  >
                    Junction {index + 1}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
          {component && (
            <div className="mt-2">
              {component.kind === "subcircuit" && (
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => onOpen(component.id)}
                >
                  Inspect {names.get(component.id)}
                </Button>
              )}
              <TerminalReadings
                component={component}
                frame={local}
                onProbe={(kind, target, label) =>
                  onProbe(kind, target, `${names.get(component.id)} ${label}`)
                }
              />
            </div>
          )}
          {net && (
            <div className="mt-3 grid justify-items-start gap-2 text-xs">
              <span>
                Net voltage{" "}
                <output aria-label="Net voltage" aria-live="off">
                  {format(netVoltage ?? NaN, "V")}
                </output>
              </span>
              {netVoltage !== undefined && (
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() =>
                    onProbe(
                      "voltage",
                      net,
                      wire
                        ? `Wire ${document.electrical.wires.indexOf(wire) + 1} voltage`
                        : `Junction ${document.electrical.junctions.findIndex(({ id }) => net.kind === "junction" && net.junctionId === id) + 1} voltage`
                    )
                  }
                >
                  Plot net voltage
                </Button>
              )}
            </div>
          )}
          {!local && (
            <p className="mt-3 text-xs text-muted-foreground">
              Waiting for a parent simulation frame.
            </p>
          )}
        </aside>
      </div>
    </section>
  )
}
