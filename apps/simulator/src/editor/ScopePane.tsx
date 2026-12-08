import type { ScopePaneLayout, ScopeSamples, TraceSettings } from "./core"
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { SettingsIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { core } from "./core"
import type { TracePatch } from "./ScopeContextMenu"
import { ScopeScaleMenu } from "./ScopeScaleMenu"
import { ScopeSpectrumPlot } from "./ScopeSpectrumPlot"
import { minimumValueDivision, timeDivisions, valueDivisions } from "./scopeScales"
import { minimumScopeHeight } from "./scopeDock"
import {
  formatScope,
  scopeMeasurements,
  scopeReadouts,
  traceDisplay,
  scopeSampleIndex,
  scopeColumnPath,
  scopePath,
  scopePathScale,
  scopeTimeRuler,
  scopeUnit,
  updateAutoRange,
} from "./scopeDisplay"
import type { ScopeRendering } from "./scopeDisplay"
export type ScopeTrace = TraceSettings & {
  id: string
  label: string
  color: string
  values: ScopeSamples
  min: number | null
  max: number | null
  last?: number
}

export function ScopePane({
  id,
  channels,
  times,
  rendering,
  hideUi = false,
  start,
  end,
  timeDivision,
  spectrum,
  display,
  trigger,
  triggered,
  onTrigger,
  cursor,
  liveFraction,
  onHold,
  selectedTrace,
  onSelectTrace,
  onRenameChannel,
  onDisplayScales,
  onTimeScale,
  onTraceSettings,
  onCursor,
  onLeave,
}: {
  id: string
  channels: ScopeTrace[]
  times: ScopeSamples
  rendering: ScopeRendering
  hideUi?: boolean
  start: number
  end: number
  trigger?: ScopePaneLayout["trigger"]
  triggered?: boolean
  onTrigger: (trigger: NonNullable<ScopePaneLayout["trigger"]>) => void
  timeDivision: number
  spectrum?: ScopePaneLayout["spectrum"]
  display?: ScopePaneLayout["display"]
  cursor: number | null
  liveFraction?: number
  onHold: (fraction: number | null) => void
  selectedTrace?: string
  onSelectTrace: (id: string) => void
  onRenameChannel: (id: string, scale?: number) => void
  onDisplayScales: (scales: ReadonlyMap<string, number>) => void
  onTimeScale: (division: number) => void
  onTraceSettings: (id: string, patch: TracePatch) => void
  onCursor: (fraction: number) => void
  onLeave: () => void
}) {
  const pointerPosition = useRef(0)
  const heldPointer = useRef<number | null>(null)
  const plotRef = useRef<SVGSVGElement>(null)
  const plotId = useId()
  const [plotSize, setPlotSize] = useState({ width: 720, height: 200 })
  useEffect(() => {
    const element = plotRef.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width > 0 && height > 0) setPlotSize({ width, height })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const { width, height } = plotSize
  const timeRuler = scopeTimeRuler(end, timeDivision)
  const left = hideUi ? 4 : 55,
    right = width - (hideUi ? 4 : 17),
    top = hideUi ? 4 : 14,
    bottom = height - (hideUi ? 4 : 28)
  const plotWidth = Math.max(1, right - left),
    plotHeight = bottom - top
  const divisions = display?.divisions ?? 8
  const visible = channels
  const rawMappings = useMemo(
    () => new Map(channels.map((trace) => [trace.id, traceDisplay(trace)])),
    [channels]
  )
  const autoRanges = useRef(
    new Map<string, ReturnType<typeof updateAutoRange>>()
  )
  const [autoScales, setAutoScales] = useState(new Map<string, number>())
  const sampleTime = times.at(-1)
  // A triggered sweep can retain one sample beyond the right edge for drawing.
  const visibleCount =
    sampleTime !== undefined && sampleTime > end
      ? times.length - 1
      : times.length
  const rmsReadings = useMemo(() => {
    const readings = new Map<string, string>()
    if (hideUi) return readings
    for (const trace of channels) {
      if (!trace.showRms) continue
      const { rms } = scopeMeasurements(trace.values, visibleCount)
      const unit = scopeUnit(trace.kind)
      readings.set(trace.id, formatScope(rms, unit))
    }
    return readings
  }, [channels, visibleCount, hideUi])
  useLayoutEffect(() => {
    const now = performance.now()
    const previous = autoRanges.current
    const ranges = new Map<string, ReturnType<typeof updateAutoRange>>()
    let scaleChanged = false
    for (const trace of channels) {
      const mapping = rawMappings.get(trace.id)!
      if (sampleTime === undefined || !trace.values.length) continue
      if (display?.fitRange || Number.isFinite(trace.scale) && trace.scale! > 0) continue
      const range = updateAutoRange(
        previous.get(trace.id),
        mapping,
        trace.coupling,
        sampleTime,
        now
      )
      ranges.set(trace.id, range)
      if (previous.get(trace.id)?.scale !== range.scale) scaleChanged = true
    }
    autoRanges.current = ranges
    if (scaleChanged || previous.size !== ranges.size)
      setAutoScales(
        new Map([...ranges].map(([id, range]) => [id, range.scale]))
      )
  }, [channels, rawMappings, sampleTime, display?.fitRange])
  const mappings = useMemo(
    () =>
      new Map(channels.map((trace) => {
        const mapping = rawMappings.get(trace.id)!
        const { min, max } = trace
        if (display?.fitRange && !trace.scale && min !== null && max !== null && max > min) {
          const scale = Math.max(minimumValueDivision, (max - min) * 1.1 / divisions)
          return [trace.id, { ...mapping, mean: (max + min) / 2, scale }]
        }
        return [trace.id, { ...mapping, scale: autoScales.get(trace.id) ?? mapping.scale }]
      })),
    [autoScales, rawMappings, channels, display?.fitRange, divisions]
  )
  useLayoutEffect(() => {
    onDisplayScales(
      new Map([...mappings].map(([id, mapping]) => [id, mapping.scale]))
    )
  }, [mappings, onDisplayScales])
  const axis =
    channels.find((trace) => trace.id === selectedTrace) || channels[0]
  const axisMapping = axis && mappings.get(axis.id)
  const axisLabel = (division: number) =>
    axisMapping
      ? formatScope(
          (division - axisMapping.offset) * axisMapping.scale +
            (display?.fitRange && !axis.scale && axis.max !== axis.min ? axisMapping.mean : 0),
          axisMapping.unit
        )
      : ""
  const readings = useMemo(() => {
    if (!display || hideUi || !axis || !axisMapping) return []
    const rows = scopeReadouts(display, times, axis.values, visibleCount, axisMapping.unit)
    if (display.source) rows.unshift(axis.label)
    if (display.scales) rows.push(`${formatScope(timeDivision, "s")}/div · ${formatScope(axisMapping.scale, axisMapping.unit)}/div`)
    return rows
  }, [axis, axisMapping, display, hideUi, timeDivision, times, visibleCount])
  const x = useCallback(
    (time: number) =>
      left + ((time - start) / Math.max(end - start, 1e-12)) * plotWidth,
    [left, start, end, plotWidth]
  )
  const y = useCallback(
    (value: number) =>
      Math.max(
        top - 2,
        Math.min(bottom + 2, top + plotHeight / 2 - (value / divisions) * plotHeight)
      ),
    [top, bottom, plotHeight, divisions]
  )
  const cursorIndex = cursor === null ? -1 : scopeSampleIndex(times, cursor)
  const changeTimePreset = useCallback(
    (value: number | undefined) => {
      if (value !== undefined) onTimeScale(value)
    },
    [onTimeScale]
  )
  const changeTracePreset = useCallback(
    (scale: number | undefined, traceId?: string) => {
      if (traceId !== undefined) onTraceSettings(traceId, { scale })
    },
    [onTraceSettings]
  )
  function pointerFraction(element: SVGSVGElement, clientX: number) {
    const rect = element.getBoundingClientRect()
    return Math.max(
      0,
      Math.min(
        1,
        (clientX - rect.left - (rect.width * left) / width) /
          ((rect.width * plotWidth) / width)
      )
    )
  }
  function releaseCursor(element: SVGSVGElement, pointerId: number) {
    if (heldPointer.current !== pointerId) return
    heldPointer.current = null
    onHold(null)
    onCursor(pointerPosition.current)
    if (element.hasPointerCapture(pointerId))
      element.releasePointerCapture(pointerId)
  }
  const paths = useMemo(
    () =>
      visible.map((channel) => {
        const mapping = mappings.get(channel.id)!
        const displayValue = (value: number) =>
          (value - mapping.mean) / mapping.scale + mapping.offset
        // Vertical scaling preserves the raw extrema, so convert only the points we draw.
        const columns = Math.max(1, Math.floor(plotWidth))
        // Use the same column grid for reduction and drawing.
        const columnX = (time: number) =>
          left + ((time - start) / Math.max(end - start, 1e-12)) * columns
        const points = core.signals.envelope(
          times,
          channel.values,
          start,
          end,
          columns
        )
        const pointY = (value: number) => y(displayValue(value))
        const last = Number.isFinite(points.at(-1)?.[1]) ? points.at(-1) : undefined
        return {
          channel,
          endX: last && x(last[0]),
          endY: last && pointY(last[1]),
          d:
            rendering === "smooth"
              ? scopePath(points, x, pointY)
              : scopeColumnPath(points, columnX, pointY, left),
        }
      }),
    [visible, times, start, end, plotWidth, x, y, mappings, rendering]
  )
  const emptyMessage = !channels.length
    ? "Add voltage or current traces from a component’s Add to scope menu"
    : !visible.length
      ? "Enable a probe channel to plot it"
      : trigger?.mode === "normal"
        ? "Waiting for trigger"
        : "Run or Step to capture waveforms"

  return (
    <section
      className="group/scope h-full min-h-0 min-w-0 overflow-auto"
      data-pane={id}
    >
      <div
        className="relative flex h-full flex-col"
        style={{ minHeight: minimumScopeHeight }}
      >
        {!hideUi && (
          <div className="pointer-events-none absolute inset-x-0 top-0.5 z-10 flex justify-end pr-3 pl-[55px]">
            <div
              role="group"
              aria-label="Scope scales"
              className="pointer-events-auto max-w-full overflow-x-auto rounded bg-background/85 text-[10px]"
            >
              <div className="flex w-max items-center gap-x-2 px-1 py-0.5 whitespace-nowrap">
                <ScopeScaleMenu
                  label="Time scale"
                  unit="s"
                  value={timeDivision}
                  division={timeDivision}
                  presets={timeDivisions}
                  onChange={changeTimePreset}
                />
                <details className="relative">
                  <summary className="cursor-pointer">
                    Trigger: {trigger?.mode ?? "off"}
                    {trigger?.mode && trigger.mode !== "off"
                      ? triggered
                        ? " · triggered"
                        : " · waiting"
                      : ""}
                  </summary>
                  <div
                    className="flex items-center gap-2 py-1"
                    aria-label="Trigger controls"
                  >
                    <select
                      aria-label="Trigger mode"
                      value={trigger?.mode ?? "off"}
                      onChange={(e) =>
                        onTrigger({
                          edge: "rising",
                          level: 0,
                          ...trigger,
                          mode: e.target.value as "off" | "auto" | "normal",
                        })
                      }
                    >
                      <option value="off">Off</option>
                      <option value="auto">Auto</option>
                      <option value="normal">Normal</option>
                    </select>
                    <select
                      aria-label="Trigger source"
                      value={
                        channels.some((c) => c.id === trigger?.source)
                          ? trigger!.source
                          : (channels[0]?.id ?? "")
                      }
                      onChange={(e) =>
                        onTrigger({
                          mode: "auto",
                          edge: "rising",
                          level: 0,
                          ...trigger,
                          source: e.target.value,
                        })
                      }
                    >
                      {channels.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Trigger edge"
                      value={trigger?.edge ?? "rising"}
                      onChange={(e) =>
                        onTrigger({
                          mode: "auto",
                          level: 0,
                          ...trigger,
                          edge: e.target.value as "rising" | "falling",
                        })
                      }
                    >
                      <option value="rising">Rising</option>
                      <option value="falling">Falling</option>
                    </select>
                    <label>
                      Level{" "}
                      <input
                        className="w-20 rounded border px-1"
                        aria-label="Trigger level"
                        type="number"
                        step="any"
                        value={trigger?.level ?? 0}
                        onChange={(e) => {
                          const level = e.target.valueAsNumber
                          if (Number.isFinite(level))
                            onTrigger({
                              mode: "auto",
                              edge: "rising",
                              ...trigger,
                              level,
                            })
                        }}
                      />{" "}
                      {scopeUnit(channels.find((c) => c.id === trigger?.source)?.kind)}
                    </label>
                  </div>
                </details>
                {channels.map((trace) => {
                  const mapping = mappings.get(trace.id)!
                  return (
                    <ScopeScaleMenu
                      key={trace.id}
                      traceId={trace.id}
                      label={`Vertical scale for ${trace.label}`}
                      unit={mapping.unit}
                      value={trace.scale}
                      division={mapping.scale}
                      ac={trace.coupling === "ac"}
                      presets={valueDivisions}
                      color={trace.color}
                      allowAuto
                      onChange={changeTracePreset}
                    />
                  )
                })}
              </div>
            </div>
          </div>
        )}
        <svg
          viewBox={`0 0 ${width} ${height}`}
          ref={plotRef}
          className="min-h-0 w-full flex-1 touch-none"
          role="img"
          aria-label={`Pane ${id} voltage and current waveforms`}
          onPointerDown={(event) => {
            if (event.button !== 0) return
            event.preventDefault()
            const trace =
              event.target instanceof Element
                ? event.target.closest<SVGElement>("[data-select-trace]")
                    ?.dataset.selectTrace
                : undefined
            if (trace) onSelectTrace(trace)
            heldPointer.current = event.pointerId
            pointerPosition.current = pointerFraction(
              event.currentTarget,
              event.clientX
            )
            onHold(pointerPosition.current)
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerMove={(event) => {
            pointerPosition.current = pointerFraction(
              event.currentTarget,
              event.clientX
            )
            if (heldPointer.current === null) onCursor(pointerPosition.current)
          }}
          onPointerUp={(event) =>
            releaseCursor(event.currentTarget, event.pointerId)
          }
          onPointerCancel={(event) =>
            releaseCursor(event.currentTarget, event.pointerId)
          }
          onLostPointerCapture={(event) =>
            releaseCursor(event.currentTarget, event.pointerId)
          }
          onPointerLeave={() => {
            if (heldPointer.current === null) onLeave()
          }}
        >
          {!hideUi && axisMapping && cursorIndex >= 0 && (
            <text
              x={left + 4}
              y={top + 18}
              fill={axis.color}
              fontSize={10}
              className="font-medium tabular-nums"
              stroke="var(--background)"
              strokeWidth={3}
              paintOrder="stroke"
              data-scope-cursor-value={axis.values[cursorIndex]}
              pointerEvents="none"
            >
              Cursor {formatScope(axis.values[cursorIndex], axisMapping.unit)}
              <title>{`${axis.label} at ${formatScope(cursor, "s")} · raw sample`}</title>
            </text>
          )}
          {!hideUi && (
            <>
              {Array.from({ length: 11 }, (_, i) => {
                const gx = left + (plotWidth * i) / 10
                return (
                  <g key={`x-${i}`}>
                    <path
                      d={`M${gx} ${top}V${bottom}`}
                      stroke="var(--border)"
                    />
                    {i % 2 === 0 && (
                      <text
                        x={gx + 2}
                        y={height - 9}
                        fill="var(--muted-foreground)"
                        textAnchor="end"
                        fontSize={10}
                        className="font-mono tabular-nums"
                        data-scope-time-tick={i}
                      >
                        {timeRuler.format(start + ((end - start) * i) / 10)}
                        <tspan x={gx + 5} textAnchor="start">
                          {timeRuler.unit}
                        </tspan>
                      </text>
                    )}
                  </g>
                )
              })}
              {Array.from({ length: divisions + 1 }, (_, i) => {
                const gy = top + (plotHeight * i) / divisions
                return (
                  <g key={`y-${i}`}>
                    <path
                      d={`M${left} ${gy}H${right}`}
                      stroke={
                        i === divisions / 2 ? "var(--muted-foreground)" : "var(--border)"
                      }
                    />
                    {i % Math.max(1, Math.ceil(divisions / 5)) === 0 && (
                      <text
                        x={left - 8}
                        y={gy + 4}
                        fill={axis?.color || "var(--muted-foreground)"}
                        textAnchor="end"
                        fontSize={10}
                      >
                        {axisLabel(divisions / 2 - i)}
                      </text>
                    )}
                  </g>
                )
              })}
              {axis && (
                <path
                  d={`M${left} ${top}V${bottom}`}
                  stroke={axis.color}
                  opacity={0.65}
                />
              )}
            </>
          )}
          <defs>
            <clipPath id={`${plotId}-clip`}>
              <rect x={left} y={top} width={plotWidth} height={plotHeight} />
            </clipPath>
            {paths.map(
              ({ channel, d }, index) =>
                d && <path key={channel.id} id={`${plotId}-${index}`} d={d} />
            )}
          </defs>
          <g clipPath={`url(#${plotId}-clip)`}>
            {(spectrum?.enabled || spectrum?.phase) && (
              <ScopeSpectrumPlot times={times} channels={channels} settings={spectrum}
                left={left} top={top} width={plotWidth} height={plotHeight} hideUi={hideUi} />
            )}
            {readings.map((reading, index) => (
              <text key={index} x={left + 5} y={top + (cursorIndex >= 0 ? 32 : 16) + 12 * index}
                fill="var(--foreground)" stroke="var(--background)" strokeWidth={3}
                paintOrder="stroke" fontSize={10} pointerEvents="none">
                {reading}
              </text>
            ))}
            {paths.map(({ channel, endX, endY, d }, index) => (
              <g key={channel.id}>
                {d && (
                  <g
                    fill="none"
                    transform={`scale(${1 / scopePathScale})`}
                    data-select-trace={hideUi ? undefined : channel.id}
                    className={hideUi ? undefined : "cursor-pointer"}
                  >
                    {!hideUi && (
                      <use
                        href={`#${plotId}-${index}`}
                        stroke="transparent"
                        strokeWidth={12 * scopePathScale}
                      >
                        <title>{`Select ${channel.label}`}</title>
                      </use>
                    )}
                    <use
                      href={`#${plotId}-${index}`}
                      data-scope-trace={channel.id}
                      stroke={channel.color}
                      strokeWidth={
                        (axis?.id === channel.id ? 2.2 : 1.6) * scopePathScale
                      }
                      strokeLinejoin="round"
                    />
                  </g>
                )}
                {!hideUi && endX !== undefined && (
                  <circle
                    cx={endX}
                    cy={endY}
                    r={2}
                    fill={channel.color}
                    pointerEvents="none"
                  />
                )}
              </g>
            ))}
            {cursorIndex >= 0 && cursor !== null && (
              <path
                data-scope-cursor-time={cursor}
                d={`M${liveFraction === undefined ? x(cursor) : left + liveFraction * plotWidth} ${top}V${bottom}`}
                stroke="var(--foreground)"
                strokeDasharray="3 3"
                pointerEvents="none"
              />
            )}
          </g>
          {!hideUi &&
            (!channels.length || !visible.length || !times.length) && (
              <text
                x={left + plotWidth / 2}
                y={top + plotHeight / 2}
                textAnchor="middle"
                fill="var(--muted-foreground)"
                fontSize={12}
              >
                {emptyMessage}
              </text>
            )}
        </svg>
        {!hideUi && (
          <div
            className="absolute bottom-8 left-[55px] flex max-h-[60%] max-w-[calc(100%-67px)] flex-col items-stretch gap-1 overflow-auto text-xs"
            aria-label="Scope traces"
          >
            {channels.map((channel) => (
              <div
                key={channel.id}
                className="group/trace flex max-w-full min-w-0 items-center gap-1 rounded bg-background/80 px-1"
                data-scope-channel={channel.id}
                data-select-trace={channel.id}
              >
                <button
                  type="button"
                  className="min-w-0 flex-1 cursor-pointer truncate rounded px-1 py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:font-semibold aria-pressed:underline aria-pressed:underline-offset-4"
                  style={{ color: channel.color }}
                  title={`Use ${channel.label} for the vertical axis`}
                  aria-pressed={axis?.id === channel.id}
                  onClick={() => onSelectTrace(channel.id)}
                >
                  {channel.label}
                </button>
                {channel.showRms && (
                  <span
                    className="shrink-0 whitespace-nowrap tabular-nums"
                    style={{ color: channel.color }}
                    title="Root mean square of the raw samples in the visible window"
                  >
                    RMS {rmsReadings.get(channel.id)}
                  </span>
                )}
                <Button
                  variant="ghost"
                  size="icon-lg"
                  className="shrink-0 text-muted-foreground opacity-40 transition-opacity group-focus-within/scope:opacity-100 group-hover/scope:opacity-100 hover:text-foreground [@media(hover:none)]:opacity-100"
                  title="Trace settings"
                  aria-label={`Properties for trace ${channel.label}`}
                  onClick={() => {
                    onSelectTrace(channel.id)
                    onRenameChannel(channel.id, mappings.get(channel.id)?.scale)
                  }}
                >
                  <SettingsIcon className="size-5" aria-hidden="true" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
