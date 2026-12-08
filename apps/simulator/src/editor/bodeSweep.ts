import { advanceAnalysis, sampleChannel, withAnalysisRun } from "./analysisRun"
import type {
  CircuitDocument,
  Component,
  ScopeChannel,
  SimulationWorkerFactory,
} from "./core"
import { format } from "./componentValue"
import { applySliderSetting } from "./sliderResponse"
import type { SliderItem } from "./SliderList"

const samplesPerCycle = 20
const measurementCycles = 4
const fastStepsPerCycle = 200
export const maxBodeFrequency = (dt: number) => 1 / (samplesPerCycle * dt)

export type BodePoint = {
  frequency: number
  gain: number | null
  phase: number | null
}

export function sineWaveform(component: Component) {
  if (component.kind !== "voltageSource" && component.kind !== "voltageRail")
    return
  const waveform = component.parameters.waveform as
    { kind: string; amplitude: number; frequency: number } | undefined
  if (waveform?.kind === "sine") return waveform
}

export function canSweepBodeSlider(slider: SliderItem, sourceId: string) {
  return (
    Number.isFinite(slider.min) &&
    Number.isFinite(slider.max) &&
    slider.min !== slider.max &&
    !(slider.component.id === sourceId && slider.field === "waveform.frequency") &&
    !slider.config?.linked?.targets.some(target => target.componentId === sourceId && target.field === "waveform.frequency")
  )
}

function fundamentalFit(frequency: number) {
  let origin: number | undefined
  let count = 0
  let sin = 0,
    cos = 0,
    sin2 = 0,
    cos2 = 0,
    cross = 0
  const signals = Array.from({ length: 2 }, () => ({
    origin: 0,
    sum: 0,
    sin: 0,
    cos: 0,
    peak: 0,
  }))
  function addSignal(
    signal: (typeof signals)[number],
    value: number,
    s: number,
    c: number
  ) {
    if (count === 0) signal.origin = value
    const shifted = value - signal.origin
    signal.sum += shifted
    signal.sin += shifted * s
    signal.cos += shifted * c
    signal.peak = Math.max(signal.peak, Math.abs(value))
  }

  return {
    add(time: number, input: number, output: number) {
      origin ??= time
      const angle = 2 * Math.PI * frequency * (time - origin)
      const s = Math.sin(angle),
        c = Math.cos(angle)
      sin += s
      cos += c
      sin2 += s * s
      cos2 += c * c
      cross += s * c
      addSignal(signals[0], input, s, c)
      addSignal(signals[1], output, s, c)
      count++
    },
    result() {
      // Fit sin, cos and a DC intercept together, including non-integer
      // samples per period. Both probes use the same phase reference.
      const ss = sin2 - (sin * sin) / count
      const cc = cos2 - (cos * cos) / count
      const sc = cross - (sin * cos) / count
      const determinant = ss * cc - sc * sc
      const [input, output] = signals.map((signal) => {
        const ys = signal.sin - (signal.sum * sin) / count
        const yc = signal.cos - (signal.sum * cos) / count
        const a = (ys * cc - yc * sc) / determinant
        const b = (yc * ss - ys * sc) / determinant
        const amplitude = Math.hypot(a, b)
        return {
          amplitude,
          phase: Math.atan2(b, a),
          usable: Number.isFinite(amplitude) && amplitude > signal.peak * 1e-10,
        }
      })
      if (!input.usable || !output.usable) return null
      return {
        gain: 20 * (Math.log10(output.amplitude) - Math.log10(input.amplitude)),
        phase: ((output.phase - input.phase) * 180) / Math.PI,
      }
    },
  }
}

export async function runBodeSweep({
  document,
  sourceId,
  input,
  output,
  start,
  stop,
  count,
  settleCycles,
  timeStepMode = "circuit",
  sliderSweep,
  workerFactory,
  signal,
  onPoint,
}: {
  document: CircuitDocument
  sourceId: string
  input: ScopeChannel
  output: ScopeChannel
  start: number
  stop: number
  count: number
  settleCycles: number
  timeStepMode?: "circuit" | "fast"
  sliderSweep?: { slider: SliderItem; settings: number[] }
  workerFactory: SimulationWorkerFactory
  signal: AbortSignal
  onPoint: (point: BodePoint, curveIndex: number) => void
}) {
  const sourceIndex = document.electrical.components.findIndex(
    ({ id }) => sourceId === id
  )
  const source = document.electrical.components[sourceIndex]
  const waveform = source && sineWaveform(source)
  if (!waveform || (!sliderSweep && waveform.amplitude <= 0))
    throw new Error("Choose a sine voltage source with a positive amplitude.")
  if (
    sliderSweep &&
    (!canSweepBodeSlider(sliderSweep.slider, sourceId) ||
      !sliderSweep.settings.length ||
      sliderSweep.settings.some((setting) => !Number.isFinite(setting)))
  )
    throw new Error(
      "Choose a slider with a valid range. The Bode sweep already controls the selected source’s frequency."
    )
  if (input.id === output.id || input.kind !== output.kind)
    throw new Error("Choose two different probes of the same type.")
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(stop) ||
    start <= 0 ||
    stop <= start
  )
    throw new Error(
      "Enter a positive start frequency and a higher stop frequency."
    )
  if (!Number.isSafeInteger(count) || count < 2 || count > 101)
    throw new Error("Enter between 2 and 101 frequency points.")
  if (!Number.isSafeInteger(settleCycles) || settleCycles < 0)
    throw new Error("Enter a nonnegative whole number of settling cycles.")
  const dt = document.simulation.timeStep
  const maximum = maxBodeFrequency(dt)
  if (stop > maximum)
    throw new Error(
      `For this timestep, use a stop frequency at or below ${format(maximum, "Hz")} or reduce the timestep in Simulation settings.`
    )
  const timestepAt = (frequency: number) =>
    timeStepMode === "fast"
      ? Math.max(dt, 1 / (fastStepsPerCycle * frequency))
      : dt
  if (
    !Number.isFinite(timestepAt(start)) ||
    !Number.isSafeInteger(
      Math.ceil(
        (settleCycles + measurementCycles) / (start * timestepAt(start))
      )
    )
  )
    throw new Error(
      "The requested sweep needs too many steps. Raise the start frequency or reduce the settling cycles."
    )

  const channels = [sampleChannel(input), sampleChannel(output)]
  const logStart = Math.log(start)
  const span = Math.log(stop) - logStart
  const frequencies = Array.from({ length: count }, (_, index) =>
    index === 0
      ? start
      : index === count - 1
        ? stop
        : Math.exp(logStart + (span * index) / (count - 1))
  )
  const settings = sliderSweep?.settings ?? [null]
  await withAnalysisRun(workerFactory, signal, async (run) => {
    for (const [curveIndex, setting] of settings.entries()) {
      signal.throwIfAborted()
      const template = structuredClone(document)
      const label =
        setting === null || !sliderSweep
          ? ""
          : `${sliderSweep.slider.label} ${sliderSweep.slider.displayValue(setting)}, `
      if (setting !== null && sliderSweep)
        applySliderSetting(template, sliderSweep.slider, setting)
      const drive = sineWaveform(template.electrical.components[sourceIndex])
      if (!drive)
        throw new Error("The selected source must use a sine waveform.")
      let previousPhase: number | undefined
      for (const [index, frequency] of frequencies.entries()) {
        signal.throwIfAborted()
        if (drive.amplitude === 0) {
          onPoint({ frequency, gain: null, phase: null }, curveIndex)
          continue
        }
        try {
          const variant = structuredClone(template)
          // Each frequency starts with a freshly installed circuit.
          variant.id = `${document.id}:bode:${curveIndex}:${index}`
          const timeStep = timestepAt(frequency)
          variant.simulation = { timeStep }
          variant.electrical.components[sourceIndex].parameters.waveform = {
            ...drive,
            frequency,
          }
          await run.install(variant)
          const stepsPerCycle = 1 / (frequency * timeStep)
          await advanceAnalysis(run, Math.ceil(settleCycles * stepsPerCycle))
          const fit = fundamentalFit(frequency)
          await advanceAnalysis(
            run,
            Math.ceil(measurementCycles * stepsPerCycle),
            {
              channels,
              onBatch: ({ times, values }) => {
                for (const [i, time] of times.entries())
                  fit.add(time, values[input.id][i], values[output.id][i])
              },
            }
          )
          const response = fit.result()
          if (!response) {
            previousPhase = undefined
            onPoint({ frequency, gain: null, phase: null }, curveIndex)
            continue
          }
          const wrapped = ((response.phase + 540) % 360) - 180
          const phase =
            previousPhase === undefined
              ? wrapped
              : wrapped + 360 * Math.round((previousPhase - wrapped) / 360)
          previousPhase = phase
          onPoint({ frequency, gain: response.gain, phase }, curveIndex)
        } catch (error) {
          signal.throwIfAborted()
          const message = error instanceof Error ? error.message : String(error)
          throw new Error(`At ${label}${format(frequency, "Hz")}, ${message}`, {
            cause: error,
          })
        }
      }
    }
  })
}
