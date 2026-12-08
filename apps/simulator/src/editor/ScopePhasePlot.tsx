import { useId, useMemo } from "react"
import type { ScopePlot2d, ScopeSamples } from "./core"
import type { ScopeTrace } from "./ScopePane"
import { ScopeScaleMenu } from "./ScopeScaleMenu"
import { formatScope, traceDisplay } from "./scopeDisplay"
import { valueDivisions } from "./scopeScales"
import { phasePaths } from "./scopePhase"

export function ScopePhasePlot({
  id,
  plot,
  channels,
  times,
  hideUi,
  onPlot,
  onScale,
}: {
  id: string
  plot: ScopePlot2d
  channels: ScopeTrace[]
  times: ScopeSamples
  hideUi?: boolean
  onPlot: (plot: ScopePlot2d) => void
  onScale: (trace: string, scale: number | undefined) => void
}) {
  const clip = useId()
  const traces = useMemo(
    () => new Map(channels.map((trace) => [trace.id, trace])),
    [channels]
  )
  const x = traces.get(plot.x)
  const y = traces.get(plot.y)
  const phase = useMemo(() => {
    if (!x || !y) return null
    const horizontal = traceDisplay(x)
    const vertical = traceDisplay(y)
    const samples = (id?: string) => (id ? traces.get(id)?.values : undefined)
    const paths = phasePaths(
      { ...horizontal, values: x.values },
      { ...vertical, values: y.values },
      times,
      {
        brightness: samples(plot.brightness),
        colors: [samples(plot.red), samples(plot.green), samples(plot.blue)],
        trailSeconds: plot.trailSeconds,
      }
    )
    return { horizontal, vertical, paths }
  }, [plot, traces, times, x, y])
  const label = plot.mode === "iv" ? "I–V plot" : "XY plot"

  return (
    <section
      data-pane={id}
      data-scope-plot={plot.mode}
      className="flex h-full min-h-0 flex-col overflow-hidden"
    >
      {!hideUi && (
        <div className="flex flex-wrap items-center gap-2 px-2 py-1 text-xs">
          <span>{label}</span>
          {(["x", "y"] as const).map((axis) => {
            const trace = traces.get(plot[axis])
            const mapping = axis === "x" ? phase?.horizontal : phase?.vertical
            const axisName = axis.toUpperCase()
            return (
              <div className="flex items-center gap-1" key={axis}>
                <label className="flex items-center gap-1">
                  {axisName}
                  <select
                    value={trace?.id ?? ""}
                    onChange={(event) =>
                      onPlot({ ...plot, [axis]: event.target.value })
                    }
                  >
                    {!trace && (
                      <option value="" disabled>
                        Choose trace
                      </option>
                    )}
                    {channels.map((channel) => (
                      <option key={channel.id} value={channel.id}>
                        {channel.label}
                      </option>
                    ))}
                  </select>
                </label>
                {trace && mapping && (
                  <ScopeScaleMenu
                    label={`${axisName} axis scale`}
                    unit={mapping.unit}
                    value={trace.scale}
                    division={mapping.scale}
                    presets={valueDivisions}
                    allowAuto
                    onChange={(scale) => onScale(trace.id, scale)}
                  />
                )}
              </div>
            )
          })}
        </div>
      )}
      <div className="relative min-h-0 flex-1">
        <svg
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          className="size-full"
          role="img"
          aria-label={label}
        >
          <defs>
            <clipPath id={clip}>
              <rect width="1000" height="500" />
            </clipPath>
          </defs>
          {!hideUi &&
            Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                d={`M${i * 125} 0V500 M0 ${i * 62.5}H1000`}
                fill="none"
                stroke={i === 4 ? "var(--muted-foreground)" : "var(--border)"}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          <g clipPath={`url(#${clip})`}>
            {phase?.paths.map(({ path, color, opacity }, index) => (
              <path
                key={index}
                d={path}
                stroke={color}
                opacity={opacity}
                fill="none"
                strokeWidth={1.25}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
        </svg>
        {!hideUi && !phase?.paths.length && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center text-xs text-muted-foreground">
            {x && y
              ? "Run or Step to capture the plot"
              : "Choose a trace for each axis"}
          </div>
        )}
      </div>
      {!hideUi && phase && (
        <div className="flex justify-between px-2 text-[10px] text-muted-foreground tabular-nums">
          <span>
            X {formatScope(phase.horizontal.scale, phase.horizontal.unit)}/div
          </span>
          <span>
            Y {formatScope(phase.vertical.scale, phase.vertical.unit)}/div
          </span>
        </div>
      )}
    </section>
  )
}
