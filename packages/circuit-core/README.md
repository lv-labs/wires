# Circuit core

Document, editing and simulation code shared by the React editor and the worker.
The package owns schema-v1 documents, graph edits and the CircuitJS adapter.
The host supplies rendering, UI and storage.

## Import

Native ESM, including browser modules and modern Node:

```js
import {catalog, geometry, editing, adapter, simulation, browserTransport}
  from './packages/circuit-core/index.mjs';
```

CommonJS: `require('./packages/circuit-core')`. There are no npm dependencies or
installation step. Browser module imports use the same source files as Node.
Classic-script consumers load the generated `core/browser.js` asset built by
`makeEngineSite`; `globalThis.CircuitCore` exposes the same namespaces. Classic
modules register in `CircuitCoreModules` internally; consumers should use the
public package entry, not that implementation registry.

The optional browser transport creates a Worker only when called. The rest of the
package neither constructs a Worker nor reads `window`, DOM or storage. Modern
`structuredClone` and `crypto.randomUUID` are runtime requirements, as before.

## Ownership and modules

| Namespace / source | Responsibility |
| --- | --- |
| `catalog` / `catalog.js` | Component definitions, stable pin names/positions, defaults, placement presets, output field schemas and legacy mapping metadata |
| `geometry` / `geometry.js` | Grid/world-coordinate transforms, routes, bounds, hit testing, selection geometry, hierarchical sheet projection and probe reference resolution |
| `document` / `document.js` | Saved graph/layout validation, subcircuit models, persistent scope targets and empty schema-v1 document creation |
| `history` / `history.js` | Generic transactional snapshots, bounded undo/redo and change notifications |
| `editing` / `commands.js` | Circuit-specific commands, contact resolution, normalization, deletion, copy/paste and editor document/history sessions |
| `drag.js` | Persistent drag graph; its command dependencies are supplied by `commands.js` rather than importing UI code |
| `adapter` / `adapter.js` | Electrical validation/projection, synthetic engine input, stable-ID result mapping and synchronous engine sessions |
| `falstad` / `falstad.js` | Falstad text and XML conversion, scope restoration and import diagnostics |
| `protocol` / `protocol.js` | Worker-side revision/session guards and operation dispatch |
| `simulation` / `simulation.js` | Async lifecycle, live updates, Run/Pause and result gating; requires an injected worker factory |
| `signals` / `signals.js` | Sample history, channel identity, envelopes and scale calculations; no scope DOM |
| `browserTransport` / `browser-transport.js` | Optional request/reply Worker transport with timeouts and session identity |

Symbol SVG lives in `packages/circuit-symbols`; the active editor, forms, camera,
autosave and menu metadata live in `apps/simulator/src/editor`. Worker entry points live in
`packages/circuit-runtime`. The old JavaScript editor has been removed.
Node regression tests import this package directly. Development-only browser
harness adapters live in `tools/engine-harness`; application code does not depend
on them.

`catalog.definitions[kind].pins` describes display/world pin geometry.
`catalog.simulationModels[kind].postOrder` separately preserves native engine post
order, which can differ (voltage sources and flip-flops, for example). Do not
infer native current direction or post order from a symbol's object-key order.
Output field schemas/defaults have one owner, shared by editing and compilation.
Basic model defaults are catalog metadata; document validation and stricter engine
validation retain their distinct existing responsibilities. No new complete
form-generation schema has been invented in this extraction.

Catalog metadata is shared and read-only by contract: clone defaults before editing.
Saved documents belong to the caller. Mutable solver state belongs to its engine
session; frames/results are separate from saved circuit JSON. Saved voltage probes
can address an internal signal through a path of subcircuit instance IDs or one
bit of a grouped wire. Targets stay attached to their selected instance through
save/reopen; missing instances, wires, or bits are reported without discarding
the saved trace.

## Edit with history

```js
const editor = editing.create(savedDocument, (document, label) => {
  // Render and/or submit the committed document. Persistence is the host's choice.
}, {wireSections: true});

editor.execute({
  type: 'transform',
  selection: [{kind: 'component', id: 'r1'}],
  dx: 32,
  dy: 16
});
editor.undo();
editor.redo();
const savedAgain = editor.document; // detached snapshot
```

An immutable one-shot operation is also available:

```js
const rotated = editing.applyCommand(savedDocument, {
  type: 'transform',
  selection: [{kind: 'component', id: 'r1'}],
  rotation: 90
});
```

`applyCommand` returns an updated document without changing its input. `execute`
applies one command to the session and records one undo transaction. Unknown
commands and invalid edits throw before replacing the session's document.

Commands:

- `addComponent`: `kind`, `x`, `y`, optional `rotation`/`mirror`.
- `connect`: `from`, `to`, optional `bends`; the established pin/junction/wire/point
  target objects remain unchanged.
- `remove`: `selection` of `{kind,id}` entity references.
- `transform`: `selection`, optional `dx`/`dy`, `disconnect`, `rotation`,
  `orientations` (e.g. `[{axis:'x'}]`). Rotation and flips leave old wires in place.
- `moveSegment`: `wireId`, optional `segment`, `dx`/`dy`.
- `reconnect`: `junctionId`, `target`.
- `setParameters`: `componentId`, a `parameters` patch.
- `replace`: complete `document` (also suitable for committing a drag snapshot).

The existing focused APIs (`addProbe`, `copySelection`, `pasteSelection`,
`connectContacts`, `transaction`, etc.) remain exported. This boundary does not
require translating every existing operation into a new command format.
`editing.create` retains the old `wireSections:false` default for computational
compatibility; new frontends should opt into normalized sections as above.
`applyCommand` defaults to `wireSections:true`.

## Preview and commit a drag

```js
const drag = editing.createDragSession(editor.document,
  new Set([geometry.token('component', 'r1')]));
const preview = drag.update(32, 16); // absolute offset from pickup, in world units
// Render preview only; do not send it to history/autosave/simulation.
editor.execute({type: 'replace', document: drag.finish()});
// Or discard with drag.cancel().
```

Wire-section sessions accept `{wireId, segment}` as their third argument. Finishing
resolves dropped-wire pin contacts and cleans up temporary geometry. Reversals,
corner constraints, detached orientation and intentional loose ends retain their
existing behavior; see [DRAGGING.md](../../docs/new-simulator/DRAGGING.md).

## Use the retained simulation

The adapter can compile independently of an editor:

```js
const compiled = adapter.compile(savedDocument);
const synchronous = adapter.createSession(existingCircuitEngine);
synchronous.loadDocument(savedDocument);
const frame = synchronous.step(10);
```

For a browser worker hosted with the existing engine site:

```js
const run = simulation.create({
  autoRun: false,
  workerFactory: browserTransport.factory({
    url: new URL('/revision-worker.js', location.origin)
  }),
  onFrame: frame => { /* render stable-ID results */ }
});
await run.setDocument(editor.document);
await run.step(10);
await run.dispose();
```

`factory` forwards the coordinator's session ID and failure callback correctly.
A custom `workerFactory(options)` must return an object with matching `sessionId`,
`ready`, `request(operation, options)`, and `terminate()`. The readiness reply
contains negotiated capabilities. Browser transport location is explicit so a new
frontend can choose its worker/assets location; worker bootstraps and compiled
Java/GWT artifacts remain runtime host/deployment concerns, not document state.

See the [worker protocol](../../docs/new-simulator/WORKER-PROTOCOL.md)
for revision guards, native edits, reset/recovery and sample batches.
The [subcircuit guide](../../docs/new-simulator/SUBCIRCUITS.md) describes live
instance inspection and editing workflows.

## Verification

After building the engine site:

```sh
node tools/check_core.mjs
```

This runs all computational suites, including direct package imports, real Node
worker imports without a DOM, catalog/post-order consistency, command ownership,
undo/redo, solver fixtures, native live edits and signal acquisition. Browser
verification is separate:

```sh
python3 tools/verify_engine.py
```

## Non-electrical drawings

`layout.drawings` is an optional array, separate from `electrical.components`.
Each drawing has a stable ID, kind (`text`, `line`, `box`, `ellipse`, `polygon`),
world-coordinate points, stroke/fill, stroke width, line style, text and font size.
Boxes use four corners; ellipses use a centre and two axis endpoints. Explicit
colour values are six-digit hex; `currentColor` follows the host theme and `none`
disables paint. The document validator checks geometry and appearance.

`addDrawing` and `setDrawing` commands commit drawing edits transactionally.
Drawing entities participate in selection, drag, transforms, copy/paste, deletion
and undo/redo. Drawing-only drags leave circuit wires untouched. The solver
projection omits this layout data. Legacy annotation component models remain
supported for existing Wires files. Falstad text, boxes and lines import as sheet drawings.

Run `node tools/test_drawings.mjs` to check drawing operations and projection
invariance without browser automation.
