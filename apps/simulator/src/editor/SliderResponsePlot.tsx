import { useEffect, useRef, useState } from "react"
import { sliderPosition, sliderVoltage } from "./componentSliders"
import { format } from "./componentValue"
import type { ResponsePoint } from "./sliderResponse"

const width = 1000
const height = 340
const padding = 7
const grid = [0, 0.25, 0.5, 0.75, 1]
const cursorNames = ["A", "B"] as const
type Cursor = (typeof cursorNames)[number]
export type ResponseCursors = Partial<Record<Cursor, number>>
const cursorColours = {
  A: "text-sky-700 dark:text-sky-400",
  B: "text-amber-700 dark:text-amber-400",
}

function formatResponse(value: number, unit: string) {
  return unit ? format(value, unit) : value.toPrecision(4)
}

export function SliderResponsePlot({
  axis,
  points,
  measurement,
  unit,
  logarithmic = false,
  showHorizontalAxis = true,
  alignVerticalAxis = false,
  formatValue = formatResponse,
  cursorControl,
  series,
}: {
  axis: {
    min: number
    max: number
    label: string
    displayValue: (value: number) => string
  }
  points: ResponsePoint[]
  measurement: string
  unit: string
  logarithmic?: boolean
  showHorizontalAxis?: boolean
  alignVerticalAxis?: boolean
  formatValue?: (value: number, unit: string) => string
  cursorControl?: {
    positions: ResponseCursors
    select: (cursor: Cursor, index: number) => void
  }
  series?: { points: ResponsePoint[]; color: string }[]
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const drag = useRef<{
    cursor: Cursor
    pointerId: number
    offset: number
  } | null>(null)
  const [localCursors, setCursors] = useState<ResponseCursors>({})
  const cursors = cursorControl?.positions ?? localCursors
  const samples = points.flatMap(({ setting, value }) =>
    value === null
      ? []
      : [
          {
            setting,
            value,
            position: sliderPosition(setting, axis.min, axis.max, logarithmic),
          },
        ]
  )
  let low = Infinity
  let high = -Infinity
  for (const { points: line } of series ?? [{ points }]) {
    for (const { value } of line) {
      if (value === null) continue
      low = Math.min(low, value)
      high = Math.max(high, value)
    }
  }
  const hasValues = low <= high
  const scale = Math.max(Math.abs(low), Math.abs(high)) || 1
  const min = low === high ? low / scale - 0.1 : low / scale
  const max = low === high ? high / scale + 0.1 : high / scale
  const selected = {
    A: Math.min(cursors.A ?? 0, samples.length - 1),
    B: Math.min(cursors.B ?? samples.length - 1, samples.length - 1),
  }

  function select(cursor: Cursor, index: number) {
    const next = Math.max(0, Math.min(index, samples.length - 1))
    if (cursorControl) {
      cursorControl.select(cursor, next)
      return
    }
    setCursors((current) =>
      current[cursor] === next ? current : { ...current, [cursor]: next }
    )
  }

  function positionAt(element: HTMLDivElement, clientX: number) {
    const bounds = element.getBoundingClientRect()
    return (
      (clientX - bounds.left - padding) /
      Math.max(1, bounds.width - 2 * padding)
    )
  }

  function selectNearest(cursor: Cursor, position: number) {
    let nearest = 0
    for (let index = 1; index < samples.length; index++) {
      if (
        Math.abs(samples[index].position - position) <
        Math.abs(samples[nearest].position - position)
      )
        nearest = index
    }
    select(cursor, nearest)
  }

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext("2d")
    if (!element || !context) return
    const observer = new ResizeObserver(() => {
      const ratio = devicePixelRatio || 1
      const bounds = element.getBoundingClientRect()
      const w = Math.max(1, bounds.width)
      const h = Math.max(1, bounds.height)
      element.width = Math.round(w * ratio)
      element.height = Math.round(h * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const x = (fraction: number) => padding + fraction * (w - 2 * padding)
      const y = (fraction: number) => padding + fraction * (h - 2 * padding)
      const color = getComputedStyle(element).color
      context.strokeStyle = color
      context.globalAlpha = 0.2
      context.lineWidth = 1
      context.beginPath()
      for (const fraction of grid) {
        context.moveTo(x(fraction), y(0))
        context.lineTo(x(fraction), y(1))
        context.moveTo(x(0), y(fraction))
        context.lineTo(x(1), y(fraction))
      }
      context.stroke()

      for (const line of series ?? [{ points, color }]) {
        const positions = line.points.map(({ setting, value }) =>
          value === null
            ? null
            : [
                x(sliderPosition(setting, axis.min, axis.max, logarithmic)),
                y((max - value / scale) / (max - min)),
              ]
        )
        context.globalAlpha = 1
        context.strokeStyle = context.fillStyle = line.color
        context.lineWidth = 1.75
        context.beginPath()
        for (const [index, point] of positions.entries()) {
          if (!point) continue
          if (positions[index - 1]) context.lineTo(point[0], point[1])
          else context.moveTo(point[0], point[1])
        }
        context.stroke()
        for (const point of positions) {
          if (!point) continue
          context.beginPath()
          context.arc(point[0], point[1], 2.5, 0, 2 * Math.PI)
          context.fill()
        }
      }
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [points, series, axis, logarithmic, min, max, scale])

  return (
    <figure
      className="grid gap-2"
      aria-label={`${measurement} by ${axis.label}`}
    >
      <figcaption className="font-medium">
        {measurement}
        {unit && ` (${unit})`}
      </figcaption>
      {hasValues && (
        <div
          className={`grid gap-x-2 gap-y-1 font-mono text-[0.625rem] tabular-nums ${alignVerticalAxis ? "grid-cols-[4rem_minmax(0,1fr)]" : "grid-cols-[max-content_minmax(0,1fr)]"}`}
        >
          <div className="flex flex-col justify-between py-0.5 text-right text-muted-foreground">
            {[max, (min + max) / 2, min].map((tick, index) => (
              <span key={index}>{formatValue(tick * scale, unit)}</span>
            ))}
          </div>
          <div
            className="relative h-44 min-w-0 cursor-crosshair touch-pan-y select-none sm:h-52"
            onPointerDown={(event) => {
              if (event.button !== 0 || drag.current || !samples.length) return
              const target =
                event.target instanceof Element
                  ? event.target.closest<HTMLButtonElement>(
                      "[data-response-cursor]"
                    )
                  : null
              const element = event.currentTarget
              const position = positionAt(element, event.clientX)
              const distanceA = Math.abs(
                position - samples[selected.A].position
              )
              const distanceB = Math.abs(
                position - samples[selected.B].position
              )
              const cursor = target
                ? target.dataset.responseCursor === "B"
                  ? "B"
                  : "A"
                : distanceA <= distanceB
                  ? "A"
                  : "B"
              let offset = 0
              if (target) {
                offset = position - samples[selected[cursor]].position
                target.focus({ preventScroll: true })
              } else {
                selectNearest(cursor, position)
              }
              drag.current = { cursor, offset, pointerId: event.pointerId }
              element.setPointerCapture(event.pointerId)
            }}
            onPointerMove={(event) => {
              const active = drag.current
              if (active?.pointerId === event.pointerId)
                selectNearest(
                  active.cursor,
                  positionAt(event.currentTarget, event.clientX) - active.offset
                )
            }}
            onLostPointerCapture={(event) => {
              if (
                event.target === event.currentTarget &&
                drag.current?.pointerId === event.pointerId
              )
                drag.current = null
            }}
          >
            <canvas
              ref={canvas}
              width={width}
              height={height}
              className="block h-full w-full rounded-md bg-muted/30 text-primary"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute"
              style={{ inset: padding }}
            >
              {samples.length > 0 &&
                cursorNames.map((cursor) => {
                  const sample = samples[selected[cursor]]
                  const y = (max - sample.value / scale) / (max - min)
                  return (
                    <div
                      key={cursor}
                      className={`absolute inset-y-0 ${cursorColours[cursor]}`}
                      style={{ left: `${sample.position * 100}%` }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 border-l border-dashed border-current/70"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-current bg-popover"
                        style={{ top: `${y * 100}%` }}
                      />
                      <button
                        type="button"
                        role="slider"
                        data-response-cursor={cursor}
                        aria-label={`Cursor ${cursor}`}
                        aria-valuemin={1}
                        aria-valuemax={samples.length}
                        aria-valuenow={selected[cursor] + 1}
                        aria-valuetext={`${axis.displayValue(sample.setting)}, ${formatValue(sample.value, unit)}`}
                        className={`pointer-events-auto absolute left-0 min-w-5 cursor-ew-resize rounded border border-current bg-popover px-1 text-center font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 ${cursor === "A" ? "top-1" : "bottom-1"} ${sample.position > 0.5 ? "-translate-x-full" : ""}`}
                        onKeyDown={(event) => {
                          const index = {
                            ArrowLeft: selected[cursor] - 1,
                            ArrowDown: selected[cursor] - 1,
                            ArrowRight: selected[cursor] + 1,
                            ArrowUp: selected[cursor] + 1,
                            Home: 0,
                            End: samples.length - 1,
                          }[event.key]
                          if (index === undefined) return
                          event.preventDefault()
                          select(cursor, index)
                        }}
                      >
                        {cursor}
                      </button>
                    </div>
                  )
                })}
            </div>
          </div>
          {showHorizontalAxis && (
            <>
              <div className="col-start-2 flex justify-between px-1 text-muted-foreground">
                {[0, 0.5, 1].map((fraction) => (
                  <span key={fraction}>
                    {axis.displayValue(
                      fraction === 0
                        ? axis.min
                        : fraction === 1
                          ? axis.max
                          : sliderVoltage(
                              fraction,
                              axis.min,
                              axis.max,
                              logarithmic
                            )
                    )}
                  </span>
                ))}
              </div>
              <p className="col-start-2 text-center font-sans text-xs text-muted-foreground">
                {axis.label}
                {logarithmic && " (log scale)"}
              </p>
            </>
          )}
        </div>
      )}
      {samples.length > 0 && (
        <dl className="grid gap-1 rounded-md border px-2 py-1.5 font-mono text-[0.6875rem] tabular-nums">
          {cursorNames.map((cursor) => {
            const sample = samples[selected[cursor]]
            return (
              <div
                key={cursor}
                className="grid grid-cols-[max-content_minmax(0,1fr)_minmax(0,1fr)] items-baseline gap-2"
              >
                <dt className={cursorColours[cursor]}>Cursor {cursor}</dt>
                <dd className="text-right break-words">
                  {axis.displayValue(sample.setting)}
                </dd>
                <dd className="text-right break-words">
                  {formatValue(sample.value, unit)}
                </dd>
              </div>
            )
          })}
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 border-t pt-1">
            <dt className="text-muted-foreground">Response Δ (B − A)</dt>
            <dd>
              {formatValue(
                samples[selected.B].value - samples[selected.A].value,
                unit
              )}
            </dd>
          </div>
        </dl>
      )}
      {points.some(({ value }) => value === null) && (
        <p className="text-muted-foreground">
          Undefined measurements are shown as gaps.
        </p>
      )}
      <details>
        <summary className="w-fit cursor-pointer text-muted-foreground">
          Sample values
        </summary>
        <div className="mt-2 max-h-44 overflow-auto rounded-md border">
          <table className="w-full text-left tabular-nums">
            <thead className="sticky top-0 bg-popover">
              <tr className="border-b">
                <th className="px-2 py-1 font-medium">{axis.label}</th>
                <th className="px-2 py-1 font-medium">{measurement}</th>
              </tr>
            </thead>
            <tbody>
              {points.map(({ setting, value }) => (
                <tr key={setting} className="border-b last:border-0">
                  <td className="px-2 py-1">{axis.displayValue(setting)}</td>
                  <td className="px-2 py-1">
                    {value === null ? "Undefined" : formatValue(value, unit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  )
}
