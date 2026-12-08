import { useMemo } from "react"
import type { ScopeSamples, ScopeSpectrum } from "./core"
import type { ScopeTrace } from "./ScopePane"
import { formatScope } from "./scopeDisplay"
import { scopeSpectrum } from "./scopeSpectrum"

export function ScopeSpectrumPlot({
  times,
  channels,
  settings,
  left,
  top,
  width,
  height,
  hideUi,
}: {
  times: ScopeSamples
  channels: ScopeTrace[]
  settings: ScopeSpectrum
  left: number
  top: number
  width: number
  height: number
  hideUi?: boolean
}) {
  const { spectrum, angle } = useMemo(() => {
    const first = channels[0]
    const measure = (trace: ScopeTrace) =>
      scopeSpectrum(times, trace.values, trace.coupling === "ac")
    const spectrum = settings.enabled && first ? measure(first) : null
    const voltage = channels.filter(({ kind }) => kind === "voltage")
    const current = channels.filter(({ kind }) => kind === "current")
    if (!settings.phase || voltage.length !== 1 || current.length !== 1)
      return { spectrum }
    const v = first === voltage[0] && spectrum ? spectrum : measure(voltage[0])
    const i = first === current[0] && spectrum ? spectrum : measure(current[0])
    if (!v || !i) return { spectrum }
    let fundamental = 1
    for (let bin = 2; bin < v.bins.length; bin++) {
      if (v.bins[bin].amplitude > v.bins[fundamental].amplitude)
        fundamental = bin
    }
    if (
      v.bins[fundamental].amplitude < 1e-12 ||
      (i.bins[fundamental]?.amplitude ?? 0) < 1e-12
    )
      return { spectrum }
    const degrees =
      ((v.bins[fundamental].phase - i.bins[fundamental].phase) * 180) / Math.PI
    return { spectrum, angle: ((degrees + 540) % 360) - 180 }
  }, [times, channels, settings])

  const max = spectrum?.bins.reduce(
    (peak, bin) => Math.max(peak, bin.amplitude),
    1e-15
  )
  const path =
    spectrum &&
    max &&
    spectrum.bins
      .map(({ frequency, amplitude }, idx) => {
        const ratio = amplitude / max
        const level = settings.log
          ? Math.max(0, 1 + (20 * Math.log10(ratio)) / 80)
          : ratio
        const x = left + (width * frequency) / spectrum.nyquist
        const y = top + height * (1 - level)
        return `${idx ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`
      })
      .join("")

  return (
    <g
      data-scope-spectrum={settings.enabled || undefined}
      pointerEvents="none"
      className="text-orange-600 dark:text-orange-400"
    >
      {spectrum && path && (
        <path d={path} fill="none" stroke="currentColor" opacity={0.8} />
      )}
      {spectrum &&
        !hideUi &&
        [0, 0.25, 0.5, 0.75, 1].map((part) => {
          const x = left + width * part
          return (
            <g key={part}>
              <path
                d={`M${x} ${top}v${height}`}
                stroke="currentColor"
                opacity={0.18}
                strokeDasharray="3 4"
              />
              <text
                x={x}
                y={top + height - 5}
                textAnchor={
                  part === 0 ? "start" : part === 1 ? "end" : "middle"
                }
                fontSize={10}
                fill="currentColor"
                stroke="var(--background)"
                strokeWidth={2.5}
                paintOrder="stroke"
              >
                {formatScope(part * spectrum.nyquist, "Hz")}
              </text>
            </g>
          )
        })}
      {angle !== undefined && !hideUi && (
        <text
          x={left + width - 4}
          y={top + 23}
          textAnchor="end"
          fontSize={10}
          fill="currentColor"
          stroke="var(--background)"
          strokeWidth={2.5}
          paintOrder="stroke"
        >
          Phase angle {Number(angle.toFixed(1))}°
        </text>
      )}
    </g>
  )
}
