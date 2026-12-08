# Editor and worker protocol

The editor submits the canonical electrical projection from
[the circuit core](../../packages/circuit-core/README.md). The worker compiles the
projection to CircuitJS records and maps results back to stable component and pin
IDs. Layout, wire routes, selection and labels stay in the document/editor.

- `packages/circuit-core/simulation.js` owns the coordinator, accepted revisions,
  worker replacement, Run/Pause scheduling and result gating.
- `packages/circuit-core/protocol.js` validates the request envelope and dispatches
  operations through the adapter. `browser-transport.js` owns request timeouts.
- `packages/circuit-runtime/revision-worker.js` is the app entry point. The
  [verification harness](../../tools/engine-harness/README.md) also exercises
  the direct document and engine entry points.

## Identity and requests

The first `initialize` request establishes `protocolVersion: 1`, a fresh
`sessionId`, and capabilities. Requests carry monotonically increasing positive
`requestId` values. Later requests also carry an exact `base` of
`{documentId, circuitRevision, runEpoch}`. Operations that change circuit/run
identity carry a `target` with the same fields. The worker rejects stale bases
and duplicate requests before mutating the engine.

| Operation | Effect |
| --- | --- |
| `installCircuit` | Load a canonical electrical projection into a fresh worker and adopt its target identity. |
| `reloadCircuit` | Load a fresh circuit in the same analysis worker. Requires reset state policy and advances both circuit revision and run epoch. |
| `step` | Advance a bounded step count and optionally sample channels at each completed step. |
| `updateCircuit` | Apply a supported electrical edit and advance the circuit revision while preserving the run epoch. |
| `setSwitch`, `setContact`, `setVariableVoltage`, `setSourceFrequency`, `setPotPosition` | Apply a negotiated live update and advance the revision while preserving the run epoch. |
| `snapshot`, `readCapture` | Read the last completed frame or a component capture. |
| `reset` | Restore initial state and advance the run epoch at the same circuit revision. |
| `dispose` | End the session. |

`setPotPosition` restamps the existing solver matrix when both wiper positions
are strictly between 0 and 1. A move to or from an exact endpoint validates
the new topology and reanalyzes the existing elements.

Replies echo protocol, session and request IDs and include the accepted `state`.
Success includes `result`. Failure includes a code, message and disposition.
An engine failure faults the session. Recovery creates a new worker instead of
automatically retrying a mutation with uncertain outcome.

## Scheduling and results

Layout-only edits keep the electrical revision and solver state. The coordinator
serializes bounded steps and live updates. A worker that cannot apply a
state-preserving change can be replaced with a freshly installed candidate.
Only results for the active worker, accepted circuit/run and current result
sequence may update the editor. Pause/resume retains the run epoch. Saved JSON
does not store worker sessions, revisions or epochs.

Frames carry time, timestep, sequence, pin voltages, available component
currents/measurements and diagnostics. Optional terminal currents map to public
pin IDs and support wire-current presentation. Scope acquisition accepts up to
32 channels for differential voltage, component and terminal current, wire
current, power, capacitor charge, and supported resistance. The document layer
resolves a scalar wire branch into terminal currents with a consistent sign.
The worker samples those terms on every completed solve. Step results contain
aligned samples keyed by channel ID, independent of the renderer's display rate.

Scope targets are resolved from the saved document, not stored in the worker.
A voltage target can contain a subcircuit instance path, making identical model
signals independent for each live instance, or identify one bit of a grouped
wire. The editor resolves these targets against the current document before
requesting channels. Missing instances, wires, or out-of-range bits remain in
the saved document and are surfaced as unavailable traces. Adding a target does
not reset the worker or clear samples from existing traces; acquisition of the
new trace begins with its first returned sample.

In the electrical projection, `simulation.timeStep` is the fixed step or the
maximum adaptive step. The optional `simulation.minTimeStep` enables adaptive
stepping. Frames report the actual timestep of their last solve. Scope times
refer to the start of each completed solve and can be unevenly spaced. Adaptive
voltage recorder captures include explicit `times` for CSV export.

When the worker advertises `liveStep`, a running slider edit can include
`liveStep: {count, channels}` in its payload. The worker applies the edit and
returns a regular acquisition batch in `result.frame` under the new revision.
This keeps scope acquisition moving during consecutive slider updates.
For variable-voltage previews, the source interpolates to the requested value
across that batch's solver steps. The scope captures the intermediate circuit
response, and the last step uses the exact requested voltage.

See `tools/test_simulation_coordinator.mjs`, `tools/test_running_edits.mjs`,
`tools/test_live_reanalysis.mjs`, and `tools/test_scope_sampling.mjs` for
executable request and result examples.
