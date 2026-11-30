import { core } from "./core"
import type {
  CircuitDocument,
  Frame,
  SampleChannel,
  ScopeChannel,
  SimulationWorkerFactory,
} from "./core"

type AnalysisRun = {
  install(document: CircuitDocument): Promise<void>
  step(count: number, channels?: SampleChannel[]): Promise<Frame>
}

export function sampleChannel(probe: ScopeChannel): SampleChannel {
  return probe.kind === "current"
    ? {
        id: probe.id,
        kind: "current",
        componentId: probe.componentId,
        polarity: probe.polarity ?? 1,
      }
    : { id: probe.id, positive: probe.positive, negative: probe.negative }
}

export async function withAnalysisRun(
  workerFactory: SimulationWorkerFactory,
  signal: AbortSignal,
  task: (run: AnalysisRun) => Promise<void>
) {
  signal.throwIfAborted()
  const worker = workerFactory({ sessionId: crypto.randomUUID() })
  let revision = 0
  const abort = () => worker.terminate()
  signal.addEventListener("abort", abort, { once: true })
  try {
    await worker.ready
    signal.throwIfAborted()
    await task({
      async install(document) {
        signal.throwIfAborted()
        const { canonical } = core.adapter.compile(document)
        const next = revision + 1
        await worker.request(
          revision === 0 ? "installCircuit" : "reloadCircuit",
          {
            target: {
              documentId: document.id,
              circuitRevision: next,
              runEpoch: next,
            },
            payload: { circuit: JSON.parse(canonical), statePolicy: "reset" },
          }
        )
        signal.throwIfAborted()
        revision = next
      },
      async step(count, channels) {
        signal.throwIfAborted()
        const frame = await worker.request("step", {
          payload: { count, channels },
        })
        signal.throwIfAborted()
        return frame as Frame
      },
    })
  } finally {
    signal.removeEventListener("abort", abort)
    worker.terminate()
  }
}

export async function advanceAnalysis(
  run: AnalysisRun,
  steps: number,
  acquisition?: {
    channels: SampleChannel[]
    onBatch: (batch: NonNullable<Frame["sampleBatch"]>) => void
  }
) {
  for (let remaining = steps; remaining > 0; remaining -= 2048) {
    const count = Math.min(remaining, 2048)
    const frame = await run.step(count, acquisition?.channels)
    if (!acquisition) {
      if (!frame || frame.stopRequested)
        throw new Error("The simulation stopped before the measurement window.")
      continue
    }
    const batch = frame?.sampleBatch
    if (
      !batch ||
      batch.times.length !== count ||
      acquisition.channels.some(
        ({ id }) => batch.values[id]?.length !== count
      ) ||
      (frame?.stopRequested && remaining > count)
    )
      throw new Error(
        "The simulation stopped before all samples could be collected."
      )
    acquisition.onBatch(batch)
  }
}
