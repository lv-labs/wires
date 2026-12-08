import type { ScopeDisplaySettings, ScopePaneLayout, ScopeSamples } from "./core"
import { minimumValueDivision } from "./scopeScales"

export function formatScope(value: number | null | undefined, unit = "") {
  if (value == null || !Number.isFinite(value)) return "—"
  if (Math.abs(value) < 1e-15) value = 0
  const [scale, prefix] = [
    [1, ""],
    [1e-3, "m"],
    [1e-6, "µ"],
    [1e-9, "n"],
    [1e-12, "p"],
  ].find(([size]) => Math.abs(value) >= Number(size)) || [1, ""]
  return `${Number((value / Number(scale)).toPrecision(4))} ${prefix}${unit}`.trim()
}

export function scopeUnit(kind?: string) {
  switch (kind) {
    case "current": return "A"
    case "power": return "W"
    case "resistance": return "Ω"
    case "charge": return "C"
    default: return "V"
  }
}

const timeUnits = [
  { scale: 1, unit: "s" },
  { scale: 1e-3, unit: "ms" },
  { scale: 1e-6, unit: "µs" },
  { scale: 1e-9, unit: "ns" },
  { scale: 1e-12, unit: "ps" },
]

/** Use the same unit and decimal places across the whole ruler. */
export function scopeTimeRuler(end: number, timeDivision: number) {
  const { scale, unit } =
    timeUnits.find(({ scale }) => end >= scale) ?? timeUnits[4]
  const decimals = Math.min(
    12,
    Math.max(0, Math.ceil(Math.log10(scale / timeDivision)))
  )
  return { unit, format: (time: number) => (time / scale).toFixed(decimals) }
}

/** Statistics of raw samples in the visible window (also in AC display mode). */
export function scopeMeasurements(values: ScopeSamples, count = values.length) {
  if (!count) return { mean: null, rms: null, peakToPeak: null }
  let mean = 0,
    meanSquare = 0,
    min = Infinity,
    max = -Infinity,
    samples = 0
  for (let i = 0; i < count; i++) {
    const value = values[i]
    if (!Number.isFinite(value)) continue
    samples++
    mean += (value - mean) / samples
    meanSquare += (value * value - meanSquare) / samples
    min = Math.min(min, value)
    max = Math.max(max, value)
  }
  if (!samples) return { mean: null, rms: null, peakToPeak: null }
  return {
    mean,
    rms: Math.sqrt(Math.max(0, meanSquare)),
    peakToPeak: max - min,
  }
}

export function scopeReadouts(
  display: ScopeDisplaySettings,
  times: ScopeSamples,
  values: ScopeSamples,
  count: number,
  unit: string
) {
  if (!count) return []
  let low = Infinity
  let high = -Infinity
  let average = 0
  let samples = 0
  for (let i = 0; i < count; i++) {
    const value = values[i]
    if (!Number.isFinite(value)) continue
    low = Math.min(low, value)
    high = Math.max(high, value)
    average += (value - average) / ++samples
  }
  if (!samples) return []
  const readouts: string[] = []
  if (display.maximum) readouts.push(`Max ${formatScope(high, unit)}`)
  if (display.minimum) readouts.push(`Min ${formatScope(low, unit)}`)
  if (display.peakToPeak) readouts.push(`P–P ${formatScope(high - low, unit)}`)
  if (display.average) readouts.push(`Mean ${formatScope(average, unit)}`)
  if ((display.frequency || display.dutyCycle) && low < high) {
    const midpoint = (low + high) / 2
    let previousRise: number | undefined
    let fall: number | undefined
    let cycles = 0, duration = 0, highDuration = 0
    for (let i = 1; i < count; i++) {
      const before = values[i - 1], after = values[i]
      if (!Number.isFinite(before) || !Number.isFinite(after)) {
        previousRise = fall = undefined
        continue
      }
      const rising = before < midpoint && after >= midpoint
      const falling = before >= midpoint && after < midpoint
      if (!rising && !falling) continue
      const crossing = times[i - 1] + (midpoint - before) * (times[i] - times[i - 1]) / (after - before)
      if (falling) {
        fall = crossing
      } else {
        if (previousRise !== undefined && fall !== undefined) {
          duration += crossing - previousRise
          highDuration += fall - previousRise
          cycles++
        }
        previousRise = crossing
        fall = undefined
      }
    }
    if (duration > 0) {
      if (display.frequency) readouts.push(formatScope(cycles / duration, "Hz"))
      if (display.dutyCycle) readouts.push(`Duty ${Number((100 * highDuration / duration).toFixed(1))}%`)
    }
  }
  return readouts
}

export function scopeBounds(times: ScopeSamples, span: number) {
  const end = Math.max(span, times.at(-1) || 0)
  const start = Math.max(0, end - span)
  return { start, end, index: sampleLowerBound(times, start) }
}

/** Crop a pane independently while acquisition retains the longest requested window. */
export function scopeWindow<
  T extends {
    id?: string
    values: ScopeSamples
    min: number | null
    max: number | null
  },
>(
  channels: T[],
  times: ScopeSamples,
  span: number,
  trigger?: ScopePaneLayout["trigger"]
) {
  let { start, end, index } = scopeBounds(times, span)
  let triggered = false
  if (trigger && trigger.mode !== "off") {
    const source = channels.find((c) => c.id === trigger.source) ?? channels[0]
    if (source)
      for (let i = times.length - 1; i > 0; i--) {
        const a = source.values[i - 1],
          b = source.values[i]
        const crosses =
          trigger.edge === "rising"
            ? a < trigger.level && b >= trigger.level
            : a > trigger.level && b <= trigger.level
        if (!crosses || !Number.isFinite(a) || !Number.isFinite(b)) continue
        const crossing =
          times[i - 1] +
          ((times[i] - times[i - 1]) * (trigger.level - a)) / (b - a)
        const candidate = crossing - span * 0.2
        if (candidate < times[0] || candidate + span > times.at(-1)!) continue
        start = candidate
        end = start + span
        index = sampleLowerBound(times, start)
        triggered = true
        break
      }
    if (!triggered && trigger.mode === "normal")
      return {
        start,
        end,
        times: [],
        channels: channels.map((c) => ({
          ...c,
          values: [],
          min: null,
          max: null,
        })),
        triggered,
      }
  }
  const stop = Math.min(times.length, sampleLowerBound(times, end) + 1)
  if (index === 0 && stop === times.length)
    return { start, end, times, channels, triggered }
  return {
    start,
    end,
    triggered,
    times: times.slice(index, stop),
    channels: channels.map((channel) => {
      const values = channel.values.slice(index, stop)
      let min = Infinity,
        max = -Infinity
      for (const value of values) {
        if (!Number.isFinite(value)) continue
        min = Math.min(min, value)
        max = Math.max(max, value)
      }
      return {
        ...channel,
        values,
        min: Number.isFinite(min) ? min : null,
        max: Number.isFinite(max) ? max : null,
        last: values.at(-1),
      }
    }),
  }
}

export type ScopeRendering = "smooth" | "stepped"
export const scopePathScale = 4

/** Encode a quarter-pixel grid and collapse flat runs before submitting the SVG path. */
export function scopePath(
  points: [number, number][],
  x: (time: number) => number,
  y: (value: number) => number
) {
  let path = ""
  let lastY: number | undefined
  let lastX: number | undefined
  let pendingX: number | undefined
  for (const [time, value] of points) {
    if (!Number.isFinite(value)) {
      if (pendingX !== undefined && pendingX !== lastX) path += `H${pendingX}`
      lastX = lastY = pendingX = undefined
      continue
    }
    const nextX = Math.round(x(time) * scopePathScale)
    const nextY = Math.round(y(value) * scopePathScale)
    if (nextY === lastY) {
      pendingX = nextX
      continue
    }
    if (pendingX !== undefined && pendingX !== lastX) path += `H${pendingX}`
    path += `${lastX === undefined ? "M" : "L"}${nextX} ${nextY}`
    lastX = nextX
    lastY = nextY
    pendingX = undefined
  }
  if (pendingX !== undefined && pendingX !== lastX) path += `H${pendingX}`
  return path
}

/** Show the full range in each pixel column using vertical edges at every time scale.
 * The envelope already retains first/last and extrema for each column.
 */
export function scopeColumnPath(
  points: [number, number][],
  x: (time: number) => number,
  y: (value: number) => number,
  left: number
) {
  let path = ""
  let column: number | undefined
  let firstY = 0,
    lastY = 0,
    minY = 0,
    maxY = 0
  let previousY: number | undefined
  function flush() {
    if (column === undefined) return
    const px = Math.round((left + column) * scopePathScale)
    if (previousY !== undefined) path += `H${px}V${firstY}`
    else path += `M${px} ${firstY}`
    if (minY !== maxY) path += `M${px} ${minY}V${maxY}`
    // Resume at the last sample, not at an arbitrary extremum.
    path += `M${px} ${lastY}`
    previousY = lastY
  }
  for (const [time, value] of points) {
    if (!Number.isFinite(value)) {
      flush()
      column = previousY = undefined
      continue
    }
    const nextColumn = Math.floor(x(time) - left)
    const nextY = Math.round(y(value) * scopePathScale)
    if (nextColumn !== column) {
      flush()
      column = nextColumn
      firstY = minY = maxY = nextY
    } else {
      minY = Math.min(minY, nextY)
      maxY = Math.max(maxY, nextY)
    }
    lastY = nextY
  }
  flush()
  return path
}

/** One trace owns its vertical mapping, independent of other traces in its pane. */
export function traceDisplay(trace: {
  values: ScopeSamples
  min: number | null
  max: number | null
  scale?: number
  offset?: number
  coupling?: string
  kind?: string
}) {
  const mean = trace.coupling === "ac" ? scopeMeasurements(trace.values).mean ?? 0 : 0
  const peak =
    trace.min === null || trace.max === null
      ? 0
      : Math.max(Math.abs(trace.min - mean), Math.abs(trace.max - mean))
  const target = peak / 3.5
  const power = target > 0 ? 10 ** Math.floor(Math.log10(target)) : 0
  const automatic =
    power > 0
      ? Math.max(
          minimumValueDivision,
          ([1, 2, 5, 10].find((step) => step * power >= target) || 10) * power
        )
      : trace.kind === "current"
        ? 0.001
        : 1
  const scale =
    Number.isFinite(trace.scale) && (trace.scale || 0) > 0
      ? trace.scale!
      : automatic
  return {
    mean,
    scale,
    automatic,
    peak,
    offset: trace.offset || 0,
    unit: scopeUnit(trace.kind),
  }
}

type AutoRange = {
  scale: number
  sampleTime: number
  coupling: string | undefined
  shrinkSince?: number
}

const autoRangeSettleMs = 1200
const autoRangeShrinkDivisions = 1.4

/** Keep headroom for peaks, and require a sustained drop before zooming in. */
export function updateAutoRange(
  previous: AutoRange | undefined,
  display: Pick<ReturnType<typeof traceDisplay>, "automatic" | "peak">,
  coupling: string | undefined,
  sampleTime: number,
  now: number
): AutoRange {
  const { automatic, peak } = display
  if (
    !previous ||
    sampleTime < previous.sampleTime ||
    coupling !== previous.coupling ||
    peak > 4 * previous.scale
  ) {
    return { scale: automatic, sampleTime, coupling }
  }

  const { scale } = previous
  if (automatic >= scale || peak > autoRangeShrinkDivisions * scale)
    return { scale, sampleTime, coupling }
  if (sampleTime === previous.sampleTime) return previous

  const shrinkSince = previous.shrinkSince ?? now
  return now - shrinkSince >= autoRangeSettleMs
    ? { scale: automatic, sampleTime, coupling }
    : { scale, sampleTime, coupling, shrinkSince }
}

function sampleLowerBound(times: ScopeSamples, time: number, low = 0) {
  let high = times.length
  while (low < high) {
    const middle = (low + high) >>> 1
    if (times[middle] < time) low = middle + 1
    else high = middle
  }
  return low
}
/** Select an actual acquisition sample once, in the hovered pane. */
export function nearestScopeSample(
  times: ScopeSamples,
  time: number,
  first = 0
): number | null {
  if (first >= times.length) return null
  const next = sampleLowerBound(times, time, first)
  if (next === first) return times[first]
  if (next === times.length) return times[next - 1]
  return time - times[next - 1] <= times[next] - time
    ? times[next - 1]
    : times[next]
}
/** Other panes must show the identical sample, never a nearby substitute. */
export function scopeSampleIndex(times: ScopeSamples, time: number) {
  const index = sampleLowerBound(times, time)
  return times[index] === time ? index : -1
}
