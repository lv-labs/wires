import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { createServer } from "vite"
import { adapter, editing, falstad, protocol } from "../../../packages/circuit-core/index.mjs"
import { createEngine } from "../../../tools/engine_node_runtime.mjs"

const engineSite = resolve(process.argv[2] ?? "dist", "engine")
let workersCreated = 0
let steps = 0
function workerFactory({ sessionId }) {
  workersCreated++
  const worker = protocol.create(
    adapter.createSession(createEngine(engineSite))
  )
  let state,
    requestId = 0
  function request(operation, options) {
    if (operation === "step") steps += options.payload.count
    const reply = worker.handle({
      protocolVersion: 1,
      sessionId,
      requestId: ++requestId,
      base: state,
      operation,
      ...options,
    })
    assert.ok(reply.ok, JSON.stringify(reply.error))
    state = reply.state
    return reply.result
  }
  return {
    sessionId,
    ready: Promise.resolve({ capabilities: request("initialize") }),
    request,
    terminate() {},
  }
}

const server = await createServer({
  server: { middlewareMode: true, ws: false, watch: null },
  appType: "custom",
})
try {
  const { runBodeSweep } = await server.ssrLoadModule(
    "/src/editor/bodeSweep.ts"
  )
  const { responseProbes, runSliderResponse } = await server.ssrLoadModule(
    "/src/editor/sliderResponse.ts"
  )
  const document = JSON.parse(
    readFileSync(
      new URL(
        "../../../docs/new-simulator/examples/rc-charge.json",
        import.meta.url
      )
    )
  )
  const source = document.electrical.components.find(({ id }) => id === "v1")
  source.parameters.waveform = {
    kind: "sine",
    frequency: 900,
    amplitude: 0.25,
    offset: 1.5,
    phase: 0.4,
  }
  const capacitor = document.electrical.components.find(({ id }) => id === "c1")
  capacitor.parameters.integration = "trapezoidal"
  document.probes.push(
    {
      id: "drive",
      kind: "voltage",
      positive: { kind: "pin", componentId: "v1", pinId: "p" },
      reference: "ground",
    },
    {
      id: "zero",
      kind: "voltage",
      positive: { kind: "pin", componentId: "g1", pinId: "g" },
      reference: "ground",
    }
  )
  const probes = responseProbes(document)
  const probe = (id) => probes.find((entry) => entry.id === id)
  const signal = new AbortController().signal
  const cutoff = 1 / (2 * Math.PI * 0.001)
  const options = {
    document,
    sourceId: source.id,
    input: probe("drive"),
    output: probe("probe-out"),
    start: cutoff / 10,
    stop: cutoff * 10,
    count: 3,
    settleCycles: 24,
    workerFactory,
    signal,
  }
  const points = []
  await runBodeSweep({ ...options, onPoint: (point) => points.push(point) })
  const circuitSteps = steps
  assert.equal(workersCreated, 1)
  assert.equal(points.length, 3)
  assert.ok(Math.abs(points[1].frequency - cutoff) < 1e-9)
  for (const { frequency, gain, phase } of points) {
    const ratio = frequency / cutoff
    assert.ok(
      gain !== null &&
        Math.abs(gain - -10 * Math.log10(1 + ratio ** 2)) < 0.025,
      `Gain at ${frequency}: ${gain}`
    )
    assert.ok(
      phase !== null &&
        Math.abs(phase - (-Math.atan(ratio) * 180) / Math.PI) < 0.15,
      `Phase at ${frequency}: ${phase}`
    )
  }
  assert.equal(source.parameters.waveform.frequency, 900)
  const fast = []
  await runBodeSweep({
    ...options,
    timeStepMode: "fast",
    onPoint: (point) => fast.push(point),
  })
  assert.equal(workersCreated, 2)
  assert.ok(steps - circuitSteps < circuitSteps / 5)
  assert.equal(document.simulation.timeStep, 1e-5)
  for (const [index, point] of fast.entries()) {
    assert.equal(point.frequency, points[index].frequency)
    assert.ok(Math.abs(point.gain - points[index].gain) < 0.025)
    assert.ok(Math.abs(point.phase - points[index].phase) < 0.15)
  }
  const overlaid = [[], []]
  await runBodeSweep({
    ...options,
    sliderSweep: {
      slider: {
        component: capacitor,
        field: "capacitance",
        label: "Capacitance",
        min: 1e-6,
        max: 2e-6,
        displayValue: String,
      },
      settings: [1e-6, 2e-6],
    },
    onPoint: (point, index) => overlaid[index].push(point),
  })
  assert.deepEqual(overlaid[0], points)
  assert.deepEqual(
    overlaid[1].map(({ frequency }) => frequency),
    points.map(({ frequency }) => frequency)
  )
  assert.ok(Math.abs(overlaid[1][1].gain + 10 * Math.log10(5)) < 0.025)
  assert.ok(
    Math.abs(overlaid[1][1].phase + (Math.atan(2) * 180) / Math.PI) < 0.15
  )
  assert.equal(capacitor.parameters.capacitance, 1e-6)

  const amplitudes = [[], []]
  await runBodeSweep({
    ...options,
    sliderSweep: {
      slider: {
        component: source,
        field: "waveform.amplitude",
        label: "Amplitude",
        min: 0,
        max: 0.25,
        displayValue: String,
      },
      settings: [0, 0.25],
    },
    onPoint: (point, index) => amplitudes[index].push(point),
  })
  assert.ok(
    amplitudes[0].every(({ gain, phase }) => gain === null && phase === null)
  )
  assert.deepEqual(amplitudes[1], points)
  const undefinedPoints = []
  await runBodeSweep({
    ...options,
    input: probe("zero"),
    start: 500,
    stop: 1000,
    count: 2,
    onPoint: (point) => undefinedPoints.push(point),
  })
  assert.deepEqual(undefinedPoints, [
    { frequency: 500, gain: null, phase: null },
    { frequency: 1000, gain: null, phase: null },
  ])
  await assert.rejects(
    runBodeSweep({ ...options, stop: 6000, onPoint() {} }),
    /timestep/
  )

  const traces = []
  await runSliderResponse({
    document,
    slider: {
      component: source,
      field: "waveform.amplitude",
      displayValue: String,
    },
    settings: [0.25, 0.5],
    output: probe("drive"),
    measurement: "waveforms",
    settle: 0,
    window: 0.05,
    workerFactory,
    signal,
    onResult: (trace) => traces.push(trace),
  })
  assert.deepEqual(
    traces.map(({ setting }) => setting),
    [0.25, 0.5]
  )
  for (const { duration, samples } of traces) {
    assert.equal(samples[0][0], 0)
    assert.ok(Math.abs(duration - 0.05) < 1e-12)
    assert.ok(samples.length > 0)
  }
  const { componentSliderItems } = await server.ssrLoadModule("/src/editor/componentSliderItems.ts")
  const { applySliderSetting, sliderChanges } = await server.ssrLoadModule("/src/editor/componentSliders.ts")
  const input = readFileSync(new URL("../../../tools/fixtures/falstad-import/shared-slider.xml", import.meta.url), "utf8")
  const linked = falstad.importText(input).document
  const items = document => componentSliderItems(document.electrical.components, document.layout.propertySliders)
  const [shared] = items(linked)
  assert.equal(items(linked).length, 1)
  assert.equal(shared.value, .5)
  assert.deepEqual(sliderChanges(linked, shared, .53).map(({ value }) => value), [600, 1100, 110])
  const editor = editing.create(linked)
  editor.transaction("Adjust shared properties", draft => applySliderSetting(draft, shared, .53))
  const reopened = JSON.parse(JSON.stringify(editor.document))
  assert.equal(items(reopened)[0].value, .53, "A stepped leader must retain the saved shared position")
  assert.deepEqual(reopened.electrical.components.filter(({ kind }) => kind === "resistor").map(({ parameters }) => parameters.resistance), [600, 1100])
  editor.undo()
  assert.deepEqual(editor.document, linked, "One undo restores every linked value and the position")
  const sharedResults = []
  await runSliderResponse({
    document: reopened,
    slider: items(reopened)[0],
    settings: [0, .53, 1],
    output: responseProbes(reopened)[0],
    measurement: "final",
    settle: 0,
    window: .001,
    workerFactory,
    signal,
    onResult: (point) => sharedResults.push(point.value),
  })
  for (const [index, expected] of [10*2200/2300, 110*1100/1700, 1000*200/1300].entries())
    assert.ok(Math.abs(sharedResults[index] - expected) < 1e-8)
  const continuous = falstad.importText(input.replace('stp="100"', '')).document
  const values = sliderChanges(continuous, items(continuous)[0], .53).map(({ value }) => value)
  assert.ok(Math.abs(values[0] - 630) < 1e-9)
  assert.ok(Math.abs(values[1] - 1140) < 1e-9, "A follower uses the leader's continuous mapping")
  const descending = falstad.importText(input.replace('mn="100" mx="1100"', 'mn="1100" mx="100"')).document
  assert.deepEqual([0, 1].map(position => sliderChanges(descending, items(descending)[0], position)[0].value), [1100, 100])
  console.log(
    "Bode sweep and slider response passed, including shared controls, worker readings, save/reopen, and undo."
  )
} finally {
  await server.close()
}
