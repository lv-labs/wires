import type { PointerEvent } from "react"
import { core } from "./core"
import type { CircuitDocument, Component, Point, SubcircuitModel } from "./core"

export type SheetHandle = { terminal: string } | { x: -1 | 1; y: -1 | 1 }
type SheetPose = CircuitDocument["layout"]["components"][string]

const pitch =
  core.geometry.grid * (core.catalog.definitions.subcircuit.drawingScale ?? 1)
const maxSlots = 32
const limit = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))
const firstSlot = (size: number) => Math.floor((size - 1) / 2)

export function drawnSheet(start: Point, end: Point) {
  const columns = limit(
    Math.round(Math.abs(end.x - start.x) / pitch),
    1,
    maxSlots
  )
  const rows = limit(Math.round(Math.abs(end.y - start.y) / pitch), 1, maxSlots)
  const x = end.x < start.x ? start.x - columns * pitch : start.x
  const y = end.y < start.y ? start.y - rows * pitch : start.y
  return {
    x,
    y,
    columns,
    rows,
    width: columns * pitch,
    height: rows * pitch,
    origin: {
      x: x + (firstSlot(columns) + 0.5) * pitch,
      y: y + (firstSlot(rows) + 0.5) * pitch,
    },
  }
}

function pinHandle(
  side: number,
  position: number,
  columns: number,
  rows: number
): Point {
  const x = (position - firstSlot(columns)) * pitch
  const y = (position - firstSlot(rows)) * pitch
  const left = -(firstSlot(columns) + 0.5) * pitch
  const top = -(firstSlot(rows) + 0.5) * pitch
  return [
    { x, y: top },
    { x, y: top + rows * pitch },
    { x: left, y },
    { x: left + columns * pitch, y },
  ][side]
}

export function sheetLayoutChange(
  component: Component,
  pose: SheetPose,
  handle: SheetHandle,
  delta: Point
) {
  const previous = component.parameters as SubcircuitModel["parameters"]
  const { columns, rows, showName, ports } = previous
  const [dx, dy] = core.geometry.rotateOffset(delta.x, delta.y, -pose.rotation)
  const x = pose.mirror ? -dx : dx
  const y = dy
  if ("terminal" in handle) {
    const pin = ports.find(({ terminal }) => terminal === handle.terminal)!
    const anchor = pinHandle(pin.side, pin.position, columns, rows)
    const point = { x: anchor.x + x, y: anchor.y + y }
    const candidates = [0, 1, 2, 3].map((side) => {
      const [coordinate, size] = side < 2 ? [point.x, columns] : [point.y, rows]
      const position = limit(
        Math.round(coordinate / pitch) + firstSlot(size),
        0,
        size - 1
      )
      return {
        side,
        position,
        distance: core.geometry.distance(
          point,
          pinHandle(side, position, columns, rows)
        ),
      }
    })
    const { side, position } = candidates.reduce(
      (nearest, candidate) =>
        candidate.distance < nearest.distance ? candidate : nearest,
      candidates[pin.side]
    )
    if (side === pin.side && position === pin.position) return
    const placements = ports.map((port) =>
      port === pin
        ? { ...port, side, position }
        : port.side === side && port.position === position
          ? { ...port, side: pin.side, position: pin.position }
          : port
    )
    return { layout: { columns, rows, showName, ports: placements } }
  }
  // Keep the opposite corner fixed and retain the slots along stationary edges.
  const resize = (
    size: number,
    slots: number[],
    direction: number,
    delta: number
  ) => {
    const min = Math.max(
      1,
      ...slots.map((slot) => (direction < 0 ? size - slot : slot + 1))
    )
    const next = limit(
      size + Math.round((direction * delta) / pitch),
      min,
      maxSlots
    )
    const shift = direction < 0 ? next - size : 0
    return {
      size: next,
      shift,
      offset: (firstSlot(next) - firstSlot(size) - shift) * pitch,
    }
  }
  const horizontal = resize(
    columns,
    ports.filter((pin) => pin.side < 2).map((pin) => pin.position),
    handle.x,
    x
  )
  const vertical = resize(
    rows,
    ports.filter((pin) => pin.side >= 2).map((pin) => pin.position),
    handle.y,
    y
  )
  if (horizontal.size === columns && vertical.size === rows) return
  const placements = ports.map((port) => ({
    ...port,
    position:
      port.position + (port.side < 2 ? horizontal.shift : vertical.shift),
  }))
  return {
    layout: {
      columns: horizontal.size,
      rows: vertical.size,
      showName,
      ports: placements,
    },
    offset: { x: horizontal.offset, y: vertical.offset },
  }
}

export function SheetLayoutHandles({
  component,
  pose,
  scale,
  onHandle,
}: {
  component: Component
  pose: SheetPose
  scale: number
  onHandle: (handle: SheetHandle, event: PointerEvent<SVGElement>) => void
}) {
  const { columns, rows, ports } =
    component.parameters as SubcircuitModel["parameters"]
  const {
    x,
    y,
    centerX = 0,
    centerY = 0,
  } = core.geometry.componentHitBox(component)
  const directions = [-1, 1] as const
  const radius = Math.min(5 / scale, pitch / 5)
  return (
    <g
      data-export-ignore=""
      transform={`translate(${pose.x} ${pose.y}) rotate(${pose.rotation}) scale(${pose.mirror ? -1 : 1} 1)`}
      fill="var(--background)"
      stroke="var(--primary)"
      strokeWidth={1.5 / scale}
    >
      {directions.flatMap((dx) =>
        directions.map((dy) => {
          const [sx, sy] = core.geometry.rotateOffset(
            dx * (pose.mirror ? -1 : 1),
            dy,
            pose.rotation
          )
          return (
            <rect
              key={`${dx}:${dy}`}
              data-sheet-resize={`${dx}:${dy}`}
              aria-label="Resize sheet"
              x={centerX + dx * x - radius}
              y={centerY + dy * y - radius}
              width={2 * radius}
              height={2 * radius}
              style={{ cursor: sx === sy ? "nwse-resize" : "nesw-resize" }}
              onPointerDown={(event) => onHandle({ x: dx, y: dy }, event)}
            />
          )
        })
      )}
      {ports.map(({ terminal, side, position, label }) => {
        const point = pinHandle(side, position, columns, rows)
        return (
          <circle
            key={terminal}
            data-sheet-pin={label}
            aria-label={`Move sheet pin ${label}`}
            cx={point.x}
            cy={point.y}
            r={radius}
            style={{ cursor: "grab" }}
            onPointerDown={(event) => onHandle({ terminal }, event)}
          />
        )
      })}
    </g>
  )
}
