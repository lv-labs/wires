import type { ScopeSamples } from "./core"

type Axis = {
  values: ScopeSamples
  scale: number
  offset: number
  mean: number
}
type Modulator = ScopeSamples | undefined

export function phasePaths(
  x: Axis,
  y: Axis,
  times: ScopeSamples,
  {
    brightness,
    colors,
    trailSeconds,
  }: {
    brightness?: ScopeSamples
    colors: [Modulator, Modulator, Modulator]
    trailSeconds?: number
  }
) {
  const paths: { color: string; opacity: number; path: string }[] = []
  const end = Math.min(times.length, x.values.length, y.values.length)
  const start = Math.max(0, end - 8192)
  const strength = (values: Modulator, absolute = false) => {
    let fullScale = 5
    if (!values) return () => 0
    for (let i = start; i < end; i++) {
      const value = absolute ? Math.abs(values[i]) : values[i]
      if (Number.isFinite(value) && value > fullScale)
        fullScale *= 2 ** Math.ceil(Math.log2(value / fullScale))
    }
    return (i: number) => {
      const value = absolute ? Math.abs(values[i]) : values[i]
      return Number.isFinite(value)
        ? Math.max(0, Math.min(1, value / fullScale))
        : 0
    }
  }
  const beam = brightness ? strength(brightness, true) : () => 1
  const [red, green, blue] = colors.map((values) => strength(values))
  const colorEnabled = colors.some(Boolean)
  let previous: string | undefined
  let run: (typeof paths)[number] | undefined
  for (let i = start; i < end; i++) {
    const px = 500 + ((x.values[i] - x.mean) / x.scale + x.offset) * 125
    const py = 250 - ((y.values[i] - y.mean) / y.scale + y.offset) * 62.5
    if (!Number.isFinite(px) || !Number.isFinite(py)) {
      previous = undefined
      run = undefined
      continue
    }
    const point = `${Math.round(px * 4) / 4} ${Math.round(py * 4) / 4}`
    const decay = trailSeconds
      ? Math.exp((times[i] - times[end - 1]) / trailSeconds)
      : 1
    const opacity = Math.round(32 * beam(i) * decay) / 32
    if (previous && opacity && point !== previous) {
      const color = colorEnabled
        ? `rgb(${Math.round(red(i) * 255)},${Math.round(green(i) * 255)},${Math.round(blue(i) * 255)})`
        : "currentColor"
      if (!run || run.color !== color || run.opacity !== opacity) {
        run = { color, opacity, path: `M${previous}` }
        paths.push(run)
      }
      run.path += `L${point}`
    } else if (!opacity) {
      run = undefined
    }
    previous = point
  }
  return paths
}
