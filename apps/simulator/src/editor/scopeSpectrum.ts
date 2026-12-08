import type { ScopeSamples } from "./core"

export function scopeSpectrum(
  times: ScopeSamples,
  values: ScopeSamples,
  ac = false
) {
  const count = Math.min(times.length, values.length)
  if (count < 8) return null
  const size = Math.min(2048, 2 ** Math.floor(Math.log2(count)))
  const first = count - size
  const dt = (times[count - 1] - times[first]) / (size - 1)
  if (!Number.isFinite(dt) || dt <= 0) return null

  // The solver's adaptive timestamps need to be resampled before an FFT.
  const real = new Float64Array(size)
  let cursor = first
  let mean = 0
  for (let i = 0; i < size; i++) {
    const t = times[first] + i * dt
    while (cursor < count - 2 && times[cursor + 1] < t) cursor++
    const interval = times[cursor + 1] - times[cursor]
    if (!(interval > 0)) return null
    const fraction = Math.max(0, Math.min(1, (t - times[cursor]) / interval))
    const sample =
      values[cursor] + fraction * (values[cursor + 1] - values[cursor])
    if (!Number.isFinite(sample)) return null
    mean += (sample - mean) / (i + 1)
    real[i] = sample
  }

  const imaginary = new Float64Array(size)
  let gain = 0
  for (let i = 0; i < size; i++) {
    const weight = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / size)
    real[i] = (real[i] - mean) * weight
    gain += weight
  }
  // In-place radix-2 transform after bit-reversal permutation.
  for (let i = 1, reversed = 0; i < size; i++) {
    let bit = size >> 1
    for (; reversed & bit; bit >>= 1) reversed ^= bit
    reversed ^= bit
    if (i < reversed) [real[i], real[reversed]] = [real[reversed], real[i]]
  }
  for (let span = 2; span <= size; span *= 2) {
    const half = span / 2
    for (let offset = 0; offset < half; offset++) {
      const theta = (-2 * Math.PI * offset) / span
      const cos = Math.cos(theta)
      const sin = Math.sin(theta)
      for (let a = offset; a < size; a += span) {
        const b = a + half
        const re = real[b] * cos - imaginary[b] * sin
        const im = real[b] * sin + imaginary[b] * cos
        real[b] = real[a] - re
        imaginary[b] = imaginary[a] - im
        real[a] += re
        imaginary[a] += im
      }
    }
  }
  const bins = Array.from({ length: size / 2 + 1 }, (_, i) => ({
    frequency: i / (size * dt),
    amplitude:
      i === 0
        ? ac
          ? 0
          : Math.abs(mean)
        : (Math.hypot(real[i], imaginary[i]) * (i === size / 2 ? 1 : 2)) / gain,
    phase: Math.atan2(imaginary[i], real[i]),
  }))
  return { bins, nyquist: 0.5 / dt }
}
