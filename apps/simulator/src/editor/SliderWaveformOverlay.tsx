import { useEffect, useMemo, useRef, useState } from "react"
import { format } from "./componentValue"
import { traceColor } from "./traceColor"
import type { SliderItem } from "./SliderList"
import type { ResponseWaveform } from "./sliderResponse"

const ticks = [0, 0.25, 0.5, 0.75, 1]
const inset = 5

export function SliderWaveformOverlay({
  slider,
  waveforms,
  measurement,
  unit,
}: {
  slider: SliderItem
  waveforms: ResponseWaveform[]
  measurement: string
  unit: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [hidden, setHidden] = useState<Set<number>>(() => new Set())
  const duration = waveforms[0].duration
  const [low, high, scale] = useMemo(() => {
    let min = Infinity
    let max = -Infinity
    for (const { samples } of waveforms) {
      for (const [, value] of samples) {
        min = Math.min(min, value)
        max = Math.max(max, value)
      }
    }
    const scale = Math.max(Math.abs(min), Math.abs(max)) || 1
    const padding = min === max ? 0.1 : 0
    return [min / scale - padding, max / scale + padding, scale]
  }, [waveforms])

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext("2d")
    if (!element || !context) return
    const observer = new ResizeObserver(() => {
      const ratio = devicePixelRatio || 1
      const { width, height } = element.getBoundingClientRect()
      if (width <= 2 * inset || height <= 2 * inset) return
      element.width = Math.round(width * ratio)
      element.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const x = (fraction: number) => inset + fraction * (width - 2 * inset)
      const y = (fraction: number) => inset + fraction * (height - 2 * inset)
      context.strokeStyle = getComputedStyle(element).color
      context.globalAlpha = 0.15
      context.beginPath()
      for (const tick of ticks) {
        context.moveTo(x(tick), y(0))
        context.lineTo(x(tick), y(1))
        context.moveTo(x(0), y(tick))
        context.lineTo(x(1), y(tick))
      }
      context.stroke()
      context.globalAlpha = 0.85
      context.lineWidth = 1.5
      for (const [index, { setting, samples }] of waveforms.entries()) {
        if (hidden.has(setting)) continue
        context.strokeStyle = traceColor(index)
        context.beginPath()
        for (const [time, value] of samples)
          context.lineTo(
            x(time / duration),
            y((high - value / scale) / (high - low))
          )
        context.stroke()
      }
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [waveforms, hidden, duration, low, high, scale])

  return (
    <figure
      className="grid min-w-0 gap-2"
      aria-label={`${measurement} over time`}
    >
      <figcaption className="font-medium">
        {measurement} ({unit})
      </figcaption>
      <div className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-2 gap-y-1 font-mono text-[0.625rem] tabular-nums">
        <div className="flex flex-col justify-between py-0.5 text-right text-muted-foreground">
          {[high, (high + low) / 2, low].map((tick, index) => (
            <span key={index}>{format(tick * scale, unit)}</span>
          ))}
        </div>
        <canvas
          ref={canvas}
          className="block h-48 w-full rounded-md bg-muted/30 text-foreground sm:h-56"
          aria-hidden="true"
        />
        <div className="col-start-2 flex justify-between text-muted-foreground">
          {[0, duration / 2, duration].map((time) => (
            <span key={time}>{format(time, "s")}</span>
          ))}
        </div>
        <p className="col-start-2 text-center font-sans text-xs text-muted-foreground">
          Time from start of capture
        </p>
      </div>
      <fieldset className="min-w-0">
        <legend className="text-muted-foreground">{slider.label}</legend>
        <div className="flex max-h-24 flex-wrap content-start gap-1 overflow-y-auto pt-1">
          {waveforms.map(({ setting }, index) => (
            <button
              key={setting}
              type="button"
              aria-pressed={!hidden.has(setting)}
              className="inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 tabular-nums hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-1 aria-pressed:font-medium aria-[pressed=false]:opacity-50"
              onClick={() =>
                setHidden((current) => {
                  const next = new Set(current)
                  if (next.has(setting)) next.delete(setting)
                  else next.add(setting)
                  return next
                })
              }
            >
              <span
                aria-hidden="true"
                className="h-0.5 w-3 rounded"
                style={{ backgroundColor: traceColor(index) }}
              />
              {slider.displayValue(setting)}
            </button>
          ))}
        </div>
      </fieldset>
    </figure>
  )
}
