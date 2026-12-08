import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { AnalysisPanel } from "./AnalysisPanel"
import { SliderResponsePlot } from "./SliderResponsePlot"
import type { ResponseCursors } from "./SliderResponsePlot"
import {
  canSweepBodeSlider,
  maxBodeFrequency,
  runBodeSweep,
  sineWaveform,
} from "./bodeSweep"
import type { BodePoint } from "./bodeSweep"
import { responseProbes, responseSettings } from "./sliderResponse"
import { traceColor } from "./traceColor"
import { scopeUnit } from "./scopeDisplay"
import type { SliderItem } from "./SliderList"
import { format } from "./componentValue"
import { formatNumberInput, parseNumber } from "./parseNumber"
import { simulationWorkerFactory } from "./simulationWorker"
import type { CircuitDocument } from "./core"

type Result = {
  start: number
  stop: number
  total: number
  probes: string
  completed: number
  sliderLabel?: string
  curves: { label: string; points: BodePoint[] }[]
  status: "running" | "complete" | "cancelled" | "error"
}

const formatFrequency = (value: number) => format(value, "Hz")
const formatBodeValue = (value: number, unit: string) =>
  `${Number(value.toFixed(2))}${unit === "°" ? "" : " "}${unit}`

export function BodePanel({
  document,
  sliders,
  onClose,
}: {
  document: CircuitDocument
  sliders: SliderItem[]
  onClose: () => void
}) {
  const sources = useMemo(
    () =>
      document.electrical.components.flatMap((component) => {
        const waveform = sineWaveform(component)
        return waveform
          ? [
              {
                id: component.id,
                label: component.reference || component.id,
                waveform,
              },
            ]
          : []
      }),
    [document]
  )
  const probes = useMemo(() => responseProbes(document), [document])
  const [sourceId, setSourceId] = useState("")
  const [inputId, setInputId] = useState("")
  const [outputId, setOutputId] = useState("")
  const [start, setStart] = useState(() => {
    const center = Math.min(
      sources[0]?.waveform.frequency ?? 1000,
      maxBodeFrequency(document.simulation.timeStep)
    )
    return formatNumberInput(center / 10)
  })
  const [stop, setStop] = useState(() =>
    formatNumberInput(
      Math.min(
        (sources[0]?.waveform.frequency ?? 1000) * 10,
        maxBodeFrequency(document.simulation.timeStep) * 0.95
      )
    )
  )
  const [pointCount, setPointCount] = useState("31")
  const [settleCycles, setSettleCycles] = useState("12")
  const [timeStepMode, setTimeStepMode] = useState<"circuit" | "fast">(
    "circuit"
  )
  const [sliderId, setSliderId] = useState("")
  const [settingCount, setSettingCount] = useState("5")
  const [result, setResult] = useState<Result | null>(null)
  const [readoutCurve, setReadoutCurve] = useState<number | null>(null)
  const [cursors, setCursors] = useState<ResponseCursors>({})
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

  const source = sources.find(({ id }) => id === sourceId) ?? sources[0]
  const availableSliders = sliders.filter((slider) =>
    canSweepBodeSlider(slider, source?.id ?? "")
  )
  const slider = availableSliders.find(({ id }) => id === sliderId)
  const input =
    probes.find(({ id }) => id === inputId) ??
    probes.find(({ kind }) => kind === "voltage") ??
    probes[0]
  const outputs = probes.filter(
    ({ id, kind }) => id !== input?.id && kind === input?.kind
  )
  const output = outputs.find(({ id }) => id === outputId) ?? outputs[0]
  const running = result?.status === "running"
  const resultStart = result?.start
  const resultStop = result?.stop
  const axis = useMemo(
    () =>
      resultStart !== undefined && resultStop !== undefined
        ? {
            min: resultStart,
            max: resultStop,
            label: "Frequency",
            displayValue: formatFrequency,
          }
        : null,
    [resultStart, resultStop]
  )
  const curves = useMemo(
    () =>
      result?.curves.map(({ points }, index) => ({
        color: traceColor(index),
        gain: points.map(({ frequency, gain }) => ({
          setting: frequency,
          value: gain,
        })),
        phase: points.map(({ frequency, phase }) => ({
          setting: frequency,
          value: phase,
        })),
      })) ?? [],
    [result]
  )
  const firstDefined = curves.findIndex(({ gain }) =>
    gain.some(({ value }) => value !== null)
  )
  const currentCurve = readoutCurve ?? Math.max(0, firstDefined)
  const selected = curves[currentCurve]
  const series = useMemo(() => {
    const ordered = selected
      ? curves.filter((curve) => curve !== selected).concat(selected)
      : curves
    return {
      gain: ordered.map(({ gain, color }) => ({ points: gain, color })),
      phase: ordered.map(({ phase, color }) => ({ points: phase, color })),
    }
  }, [curves, selected])

  async function run() {
    if (active.current || !source || !input || !output) return
    setError("")
    const controller = new AbortController()
    try {
      const first = parseNumber(
        start.trim().replace(/hz$/i, ""),
        "Start frequency"
      )
      const last = parseNumber(
        stop.trim().replace(/hz$/i, ""),
        "Stop frequency"
      )
      const count = Number(pointCount)
      if (!settleCycles.trim())
        throw new Error("Enter a number of settling cycles.")
      const variants = Number(settingCount)
      if (
        slider &&
        (!Number.isInteger(variants) || variants < 2 || variants > 101)
      )
        throw new Error("Enter between 2 and 101 slider settings.")
      const settings = slider ? responseSettings(slider, variants) : []
      const sliderSweep = slider ? { slider, settings } : undefined
      active.current = controller
      setCursors({})
      setReadoutCurve(null)
      setResult({
        start: first,
        stop: last,
        total: count * (sliderSweep ? settings.length : 1),
        probes: `${output.label} / ${input.label}${timeStepMode === "fast" ? " · Fast timestep" : ""}`,
        completed: 0,
        sliderLabel: slider?.label,
        curves: slider
          ? settings.map((setting) => ({
              label: slider.displayValue(setting),
              points: [],
            }))
          : [{ label: "", points: [] }],
        status: "running",
      })
      await runBodeSweep({
        document,
        sourceId: source.id,
        input,
        output,
        start: first,
        stop: last,
        count,
        settleCycles: Number(settleCycles),
        timeStepMode,
        sliderSweep,
        workerFactory: simulationWorkerFactory(),
        signal: controller.signal,
        onPoint: (point, curveIndex) =>
          setResult(
            (previous) =>
              previous && {
                ...previous,
                completed: previous.completed + 1,
                curves: previous.curves.map((curve, index) =>
                  index === curveIndex
                    ? { ...curve, points: [...curve.points, point] }
                    : curve
                ),
              }
          ),
      })
      if (active.current === controller)
        setResult((previous) => previous && { ...previous, status: "complete" })
    } catch (cause) {
      if (active.current && active.current !== controller) return
      if (active.current === controller) {
        const status = controller.signal.aborted ? "cancelled" : "error"
        setResult((previous) => previous && { ...previous, status })
      }
      if (!controller.signal.aborted)
        setError(cause instanceof Error ? cause.message : String(cause))
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  const cursorControl = {
    positions: cursors,
    select: (cursor: keyof ResponseCursors, index: number) =>
      setCursors((previous) =>
        previous[cursor] === index ? previous : { ...previous, [cursor]: index }
      ),
  }

  return (
    <AnalysisPanel
      title="Bode plot"
      closeLabel="Close Bode plot"
      onClose={onClose}
    >
      <p className="text-muted-foreground">
        Measure gain and phase at each frequency using the sine source’s
        amplitude and offset.
      </p>
      <form
        className="grid gap-3"
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          void run()
        }}
      >
        <fieldset className="grid min-w-0 grid-cols-2 gap-3" disabled={running}>
          <label className="col-span-2 grid min-w-0 gap-1">
            Sine source
            <NativeSelect
              className="w-full"
              value={source?.id ?? ""}
              onChange={(event) => setSourceId(event.target.value)}
            >
              {!sources.length && (
                <NativeSelectOption value="">
                  Add a sine voltage source
                </NativeSelectOption>
              )}
              {sources.map(({ id, label, waveform }) => (
                <NativeSelectOption key={id} value={id}>
                  {label} · {formatFrequency(waveform.frequency)} ·{" "}
                  {format(waveform.amplitude, "V")}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
          <label className="grid min-w-0 gap-1">
            Input probe
            <NativeSelect
              className="w-full"
              value={input?.id ?? ""}
              onChange={(event) => setInputId(event.target.value)}
            >
              {!probes.length && (
                <NativeSelectOption value="">
                  Add an input probe
                </NativeSelectOption>
              )}
              {probes.map(({ id, label, kind }) => (
                <NativeSelectOption key={id} value={id}>
                  {label} ({scopeUnit(kind)})
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
          <label className="grid min-w-0 gap-1">
            Output probe
            <NativeSelect
              className="w-full"
              value={output?.id ?? ""}
              onChange={(event) => setOutputId(event.target.value)}
            >
              {!outputs.length && (
                <NativeSelectOption value="">
                  Add a matching probe
                </NativeSelectOption>
              )}
              {outputs.map(({ id, label }) => (
                <NativeSelectOption key={id} value={id}>
                  {label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
          <label className="grid min-w-0 gap-1">
            Start frequency (Hz)
            <Input
              value={start}
              onChange={(event) => setStart(event.target.value)}
            />
          </label>
          <label className="grid min-w-0 gap-1">
            Stop frequency (Hz)
            <Input
              value={stop}
              onChange={(event) => setStop(event.target.value)}
            />
          </label>
          <label className="grid min-w-0 gap-1">
            Frequency points
            <Input
              type="number"
              min={2}
              max={101}
              value={pointCount}
              onChange={(event) => setPointCount(event.target.value)}
            />
          </label>
          <label className="grid min-w-0 gap-1">
            Settling cycles
            <Input
              type="number"
              min={0}
              value={settleCycles}
              onChange={(event) => setSettleCycles(event.target.value)}
            />
          </label>
          <label className="col-span-2 grid min-w-0 gap-1">
            Sweep timestep
            <NativeSelect
              className="w-full"
              value={timeStepMode}
              onChange={(event) =>
                setTimeStepMode(
                  event.target.value === "fast" ? "fast" : "circuit"
                )
              }
            >
              <NativeSelectOption value="circuit">
                Circuit timestep
              </NativeSelectOption>
              <NativeSelectOption value="fast">
                Fast (larger timestep at low frequencies)
              </NativeSelectOption>
            </NativeSelect>
          </label>
          {timeStepMode === "fast" && (
            <p className="col-span-2 text-muted-foreground">
              Use Circuit timestep if the circuit has fast switching or other
              behavior you need to resolve.
            </p>
          )}
          <label className="col-span-2 grid min-w-0 gap-1">
            Slider sweep
            <NativeSelect
              className="w-full"
              value={slider?.id ?? ""}
              onChange={(event) => setSliderId(event.target.value)}
            >
              <NativeSelectOption value="">None</NativeSelectOption>
              {availableSliders.map(({ id, label }) => (
                <NativeSelectOption key={id} value={id}>
                  {label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
          {slider && (
            <>
              <label className="grid min-w-0 gap-1">
                Slider settings
                <Input
                  type="number"
                  min={2}
                  max={101}
                  value={settingCount}
                  onChange={(event) => setSettingCount(event.target.value)}
                />
              </label>
              <p className="self-end pb-1 text-muted-foreground">
                {slider.displayValue(slider.min)} to{" "}
                {slider.displayValue(slider.max)}
              </p>
            </>
          )}
        </fieldset>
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
            <Button
              key="run"
              type="submit"
              disabled={!source || !input || !output}
            >
              Run sine sweep
            </Button>
          )}
          <span role="status" className="text-muted-foreground tabular-nums">
            {result &&
              result.status !== "error" &&
              `${result.status === "cancelled" ? "Cancelled · " : ""}${result.completed} of ${result.total} ${result.sliderLabel ? "frequency runs" : "frequencies"}`}
          </span>
        </div>
        {error && (
          <p role="alert" className="text-destructive">
            {error}
          </p>
        )}
      </form>
      {result && axis && selected && result.completed > 0 && (
        <>
          <p className="text-muted-foreground">{result.probes}</p>
          {result.sliderLabel && (
            <fieldset className="min-w-0">
              <legend className="text-muted-foreground">
                {result.sliderLabel} · Select a curve for cursor readings
              </legend>
              <div className="flex max-h-24 flex-wrap gap-1 overflow-y-auto pt-1">
                {result.curves.map(({ label, points }, index) => (
                  <button
                    key={index}
                    type="button"
                    disabled={!points.length}
                    aria-pressed={index === currentCurve}
                    className="inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 tabular-nums hover:bg-muted focus-visible:outline-2 disabled:opacity-50 aria-pressed:border-primary aria-pressed:bg-muted"
                    onClick={() => setReadoutCurve(index)}
                  >
                    <span
                      aria-hidden="true"
                      className="h-0.5 w-3 rounded"
                      style={{ backgroundColor: curves[index].color }}
                    />
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          <SliderResponsePlot
            axis={axis}
            logarithmic
            alignVerticalAxis
            showHorizontalAxis={false}
            points={selected.gain}
            series={result.sliderLabel ? series.gain : undefined}
            measurement="Gain"
            unit="dB"
            formatValue={formatBodeValue}
            cursorControl={cursorControl}
          />
          <SliderResponsePlot
            axis={axis}
            logarithmic
            alignVerticalAxis
            points={selected.phase}
            series={result.sliderLabel ? series.phase : undefined}
            measurement="Phase"
            unit="°"
            formatValue={formatBodeValue}
            cursorControl={cursorControl}
          />
        </>
      )}
    </AnalysisPanel>
  )
}
