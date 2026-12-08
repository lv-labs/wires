import {
  applySliderSetting,
  logarithmicSliderValue,
  sliderVoltage,
} from "./componentSliders"
import { core } from "./core"
import type {
  CircuitDocument,
  ScopeChannel,
  SimulationWorkerFactory,
} from "./core"
import { advanceAnalysis, sampleChannel, withAnalysisRun } from "./analysisRun"
import type { SliderItem } from "./SliderList"

export const responseMeasurements = {
  final: "Final value",
  rms: "RMS",
  peakToPeak: "Peak-to-peak",
  gain: "RMS gain",
  waveforms: "Waveform overlay",
} as const

export type ResponseMeasurement = keyof typeof responseMeasurements
export type ResponsePoint = { setting: number; value: number | null }
export type ResponseWaveform = {
  setting: number
  duration: number
  samples: [time: number, value: number][]
}

// Keep the edges and extrema of each bucket, in sample order, to preserve
// clipping and narrow pulses without retaining every timestep of every run.
function waveformCapture(count: number, dt: number) {
  type Sample = [time: number, value: number]
  const samples: Sample[] = []
  const bucketSize = Math.ceil(count / 1600)
  let index = 0
  let first: Sample
  let low: Sample
  let high: Sample

  return {
    samples,
    append(values: number[]) {
      for (const value of values) {
        const time = index * dt
        if (index % bucketSize === 0) first = low = high = [time, value]
        if (value < low[1]) low = [time, value]
        if (value > high[1]) high = [time, value]
        index++
        if (index % bucketSize === 0 || index === count) {
          const last: Sample = [time, value]
          for (const point of [first, low, high, last].sort(
            (a, b) => a[0] - b[0]
          )) {
            if (samples.at(-1)?.[0] !== point[0]) samples.push(point)
          }
        }
      }
    },
  }
}

export function responseProbes(document: CircuitDocument) {
  const linked = new Set(
    document.probes
      .filter((probe) => probe.scope !== false && probe.reference === "ground")
      .map((probe) => probe.sourceProbeId)
  )
  let compiled: ReturnType<typeof core.adapter.compile> | undefined
  if (document.probes.some(({ hierarchy, busBit }) => hierarchy || busBit)) {
    try {
      compiled = core.adapter.compile(document)
    } catch {
      // Present ordinary probe choices while the editable circuit is invalid.
    }
  }
  return core.geometry.scopeChannels({
    ...document,
    probes: document.probes.flatMap((probe) =>
      probe.scope === false
        ? linked.has(probe.id)
          ? []
          : [{ ...probe, scope: undefined }]
        : (probe.hierarchy || probe.busBit) && !compiled ? [] : [probe]
    ),
  }, compiled).channels
}

export function responseSettings(slider: SliderItem, count: number) {
  return [
    ...new Set(
      Array.from({ length: count }, (_, index) => {
        if (index === 0) return slider.min
        if (index === count - 1) return slider.max
        const position = index / (count - 1)
        if (!slider.config?.linked && slider.config?.logarithmic)
          return logarithmicSliderValue(
            position,
            slider.min,
            slider.max,
            slider.step
          )
        const value = sliderVoltage(position, slider.min, slider.max)
        if (!slider.config) return value
        const stepped =
          slider.min +
          Math.round((value - slider.min) / slider.step) * slider.step
        return Math.min(slider.max, stepped)
      })
    ),
  ]
}

export { applySliderSetting } from "./componentSliders"

export async function runSliderResponse({
  document,
  slider,
  settings,
  output,
  input,
  measurement,
  settle,
  window,
  workerFactory,
  signal,
  onResult,
}: {
  document: CircuitDocument
  slider: SliderItem
  settings: number[]
  output: ScopeChannel
  input?: ScopeChannel
  measurement: ResponseMeasurement
  settle: number
  window: number
  workerFactory: SimulationWorkerFactory
  signal: AbortSignal
  onResult: (entry: ResponsePoint | ResponseWaveform) => void
}) {
  const dt = document.simulation.timeStep
  const settleSteps = Math.ceil(settle / dt)
  const sampleSteps = measurement === "final" ? 1 : Math.ceil(window / dt)
  if (
    !Number.isSafeInteger(settleSteps) ||
    settleSteps < 0 ||
    !Number.isSafeInteger(sampleSteps) ||
    sampleSteps < (measurement === "final" ? 1 : 2)
  ) {
    throw new Error(
      "Use a valid settling time and a measurement window of at least two samples."
    )
  }
  if (
    measurement === "gain" &&
    (!input || input.kind !== output.kind || input.id === output.id)
  )
    throw new Error(
      "Choose a different input probe of the same type as the output."
    )

  const channels = input
    ? [sampleChannel(output), sampleChannel(input)]
    : [sampleChannel(output)]
  await withAnalysisRun(workerFactory, signal, async (run) => {
    for (const [index, setting] of settings.entries()) {
      signal.throwIfAborted()
      try {
        const variant = structuredClone(document)
        // A distinct ID forces a fresh installation instead of a state-preserving edit.
        variant.id = `${document.id}:response:${index}`
        applySliderSetting(variant, slider, setting)
        await run.install(variant)
        await advanceAnalysis(run, settleSteps)

        let minimum = Infinity
        let maximum = -Infinity
        let last = 0
        let outputRms = 0
        let inputRms = 0
        const capture = waveformCapture(sampleSteps, dt)
        const divisor = Math.sqrt(sampleSteps)
        await advanceAnalysis(run, sampleSteps, {
          channels,
          onBatch: ({ values: batch }) => {
            const values = batch[output.id]
            const inputValues = input && batch[input.id]
            if (measurement === "waveforms") {
              capture.append(values)
              return
            }
            for (const value of values) {
              minimum = Math.min(minimum, value)
              maximum = Math.max(maximum, value)
              last = value
              if (measurement === "rms" || measurement === "gain")
                outputRms = Math.hypot(outputRms, value / divisor)
            }
            if (inputValues) {
              for (const value of inputValues)
                inputRms = Math.hypot(inputRms, value / divisor)
            }
          },
        })
        if (measurement === "waveforms") {
          onResult({
            setting,
            duration: sampleSteps * dt,
            samples: capture.samples,
          })
          continue
        }
        const value = {
          final: last,
          peakToPeak: maximum - minimum,
          rms: outputRms,
          gain: outputRms / inputRms,
        }[measurement]
        onResult({ setting, value: Number.isFinite(value) ? value : null })
      } catch (error) {
        signal.throwIfAborted()
        const message = error instanceof Error ? error.message : String(error)
        throw new Error(`At ${slider.displayValue(setting)}, ${message}`, {
          cause: error,
        })
      }
    }
  })
}
