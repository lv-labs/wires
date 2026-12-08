import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { AnalysisPanel } from "./AnalysisPanel"
import { SliderResponsePlot } from "./SliderResponsePlot"
import { SliderWaveformOverlay } from "./SliderWaveformOverlay"
import { parseNumber } from "./parseNumber"
import {
  responseMeasurements,
  responseProbes,
  responseSettings,
  runSliderResponse,
} from "./sliderResponse"
import { simulationWorkerFactory } from "./simulationWorker"
import { scopeUnit } from "./scopeDisplay"
import type { CircuitDocument } from "./core"
import type { SliderItem } from "./SliderList"
import type {
  ResponseMeasurement,
  ResponsePoint,
  ResponseWaveform,
} from "./sliderResponse"

type Result = {
  slider: SliderItem
  measurement: string
  unit: string
  total: number
  points: ResponsePoint[]
  waveforms: ResponseWaveform[]
  status: "running" | "complete" | "cancelled" | "error"
}

export function SliderResponsePanel({
  document,
  slider,
  onClose,
}: {
  document: CircuitDocument
  slider: SliderItem
  onClose: () => void
}) {
  const probes = useMemo(() => responseProbes(document), [document])
  const [outputId, setOutputId] = useState(probes[0]?.id ?? "")
  const [inputId, setInputId] = useState("")
  const [measurement, setMeasurement] = useState<ResponseMeasurement>("final")
  const [pointCount, setPointCount] = useState("21")
  const [settle, setSettle] = useState("10m")
  const [window, setWindow] = useState("10m")
  const [captureDuration, setCaptureDuration] = useState("100ms")
  const [captureSettle, setCaptureSettle] = useState("0")
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState("")
  const active = useRef<AbortController | null>(null)
  useEffect(
    () => () => {
      const run = active.current
      active.current = null
      run?.abort()
    },
    []
  )

  const output = probes.find(({ id }) => id === outputId) ?? probes[0]
  const inputs = probes.filter(
    ({ id, kind }) => id !== output?.id && kind === output?.kind
  )
  const input = inputs.find(({ id }) => id === inputId) ?? inputs[0]
  const running = result?.status === "running"
  const overlay = measurement === "waveforms"
  const hasComponent = document.electrical.components.some(
    ({ id }) => id === slider.component.id
  )
  const hasRange =
    Number.isFinite(slider.min) &&
    Number.isFinite(slider.max) &&
    slider.min !== slider.max

  async function start() {
    if (
      active.current ||
      !output ||
      !hasComponent ||
      !hasRange ||
      (measurement === "gain" && !input)
    )
      return
    setError("")
    let settleTime: number
    let windowTime: number
    let settings: number[]
    try {
      const count = Number(pointCount)
      if (!Number.isInteger(count) || count < 2 || count > 101)
        throw new Error("Enter between 2 and 101 points.")
      const parseTime = (text: string, label: string) =>
        parseNumber(text.trim().replace(/s$/i, ""), label)
      settleTime = parseTime(overlay ? captureSettle : settle, "Settling time")
      const windowLabel = overlay ? "Capture duration" : "Measurement window"
      windowTime =
        measurement === "final"
          ? 0
          : parseTime(overlay ? captureDuration : window, windowLabel)
      if (settleTime < 0)
        throw new Error("Settling time must be zero or greater.")
      if (measurement !== "final" && windowTime <= document.simulation.timeStep)
        throw new Error(`${windowLabel} must span at least two samples.`)
      settings = responseSettings(slider, count)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause))
      return
    }

    const reference = measurement === "gain" ? input : undefined
    const controller = new AbortController()
    active.current = controller
    setResult({
      slider,
      measurement: `${responseMeasurements[measurement]} · ${output.label}${reference ? ` / ${reference.label}` : ""}`,
      unit: reference ? "" : scopeUnit(output.kind),
      total: settings.length,
      points: [],
      waveforms: [],
      status: "running",
    })

    try {
      await runSliderResponse({
        document,
        slider,
        settings,
        output,
        input: reference,
        measurement,
        settle: settleTime,
        window: windowTime,
        workerFactory: simulationWorkerFactory(),
        signal: controller.signal,
        onResult: (entry) => {
          setResult(
            (previous) =>
              previous &&
              ("samples" in entry
                ? { ...previous, waveforms: [...previous.waveforms, entry] }
                : { ...previous, points: [...previous.points, entry] })
          )
        },
      })
      if (active.current === controller)
        setResult((previous) => previous && { ...previous, status: "complete" })
    } catch (cause) {
      if (active.current !== controller) return
      const cancelled = controller.signal.aborted
      setResult(
        (previous) =>
          previous && { ...previous, status: cancelled ? "cancelled" : "error" }
      )
      if (!cancelled)
        setError(cause instanceof Error ? cause.message : String(cause))
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  return (
    <AnalysisPanel
      title={`Plot response for ${slider.label}`}
      closeLabel="Close plot response"
      onClose={onClose}
    >
      <p className="text-muted-foreground">
        Sweep from {slider.displayValue(slider.min)} to{" "}
        {slider.displayValue(slider.max)}. Each point starts from the circuit’s
        saved initial conditions.
      </p>
      <form
        className="grid gap-3"
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          void start()
        }}
      >
        {!hasComponent ? (
          <p>The slider’s component has been removed.</p>
        ) : !output ? (
          <p>
            Add a voltage probe or a current trace to the circuit to measure its
            response.
          </p>
        ) : !hasRange ? (
          <p>Give the slider a range of values to plot its response.</p>
        ) : (
          <fieldset
            className="grid min-w-0 grid-cols-2 gap-3"
            disabled={running}
          >
            <label className="grid min-w-0 content-start gap-1">
              Output probe
              <NativeSelect
                className="w-full"
                value={output.id}
                onChange={(event) => setOutputId(event.target.value)}
              >
                {probes.map(({ id, label, kind }) => (
                  <NativeSelectOption key={id} value={id}>
                    {label} ({scopeUnit(kind)})
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </label>
            <label className="grid min-w-0 content-start gap-1">
              Measurement
              <NativeSelect
                className="w-full"
                value={measurement}
                onChange={(event) =>
                  setMeasurement(event.target.value as ResponseMeasurement)
                }
              >
                {Object.entries(responseMeasurements).map(([id, label]) => (
                  <NativeSelectOption key={id} value={id}>
                    {label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </label>
            {measurement === "gain" && (
              <label className="grid min-w-0 content-start gap-1">
                Input probe
                <NativeSelect
                  className="w-full"
                  value={input?.id ?? ""}
                  onChange={(event) => setInputId(event.target.value)}
                >
                  {!inputs.length && (
                    <NativeSelectOption value="">
                      Add a matching input probe
                    </NativeSelectOption>
                  )}
                  {inputs.map(({ id, label }) => (
                    <NativeSelectOption key={id} value={id}>
                      {label}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </label>
            )}
            <label className="grid min-w-0 content-start gap-1">
              {overlay ? "Slider settings" : "Points"}
              <Input
                type="number"
                min={2}
                max={101}
                value={pointCount}
                onChange={(event) => setPointCount(event.target.value)}
              />
            </label>
            <label className="grid min-w-0 content-start gap-1">
              Settling time (s)
              <Input
                value={overlay ? captureSettle : settle}
                onChange={(event) =>
                  (overlay ? setCaptureSettle : setSettle)(event.target.value)
                }
              />
            </label>
            {measurement !== "final" && (
              <label className="grid min-w-0 content-start gap-1">
                {overlay ? "Capture duration (s)" : "Measurement window (s)"}
                <Input
                  value={overlay ? captureDuration : window}
                  onChange={(event) =>
                    (overlay ? setCaptureDuration : setWindow)(
                      event.target.value
                    )
                  }
                />
              </label>
            )}
          </fieldset>
        )}
        {(result || (hasComponent && output && hasRange)) && (
          <div className="flex flex-wrap items-center gap-2">
            {running ? (
              <Button
                key="cancel"
                type="button"
                variant="outline"
                onClick={() => active.current?.abort()}
              >
                Cancel sweep
              </Button>
            ) : (
              hasComponent &&
              output &&
              hasRange && (
                <Button
                  key="run"
                  type="submit"
                  disabled={measurement === "gain" && !input}
                >
                  Run sweep
                </Button>
              )
            )}
            <span role="status" className="text-muted-foreground tabular-nums">
              {result &&
                `${result.status === "cancelled" ? "Cancelled · " : ""}${result.points.length + result.waveforms.length} of ${result.total} settings`}
            </span>
          </div>
        )}
        {error && (
          <p role="alert" className="text-destructive">
            {error}
          </p>
        )}
      </form>
      {!!result?.points.length && (
        <SliderResponsePlot
          axis={result.slider}
          logarithmic={result.slider.config?.logarithmic}
          points={result.points}
          measurement={result.measurement}
          unit={result.unit}
        />
      )}
      {!!result?.waveforms.length && (
        <SliderWaveformOverlay
          slider={result.slider}
          waveforms={result.waveforms}
          measurement={result.measurement}
          unit={result.unit}
        />
      )}
    </AnalysisPanel>
  )
}
