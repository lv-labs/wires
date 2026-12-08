# Wires handoff

[The parity plan](PLAN.md) tracks full parity with the pinned Falstad component
catalog and example library. All 367 pinned Circuits menu entries pass worker
startup and 252 saved files have scope panes. The [import guide](FALSTAD-IMPORT.md)
describes accepted formats and limitations.

## Where to work

| Area | Source |
| --- | --- |
| Editor, file commands, scopes and menus | `apps/simulator/src/editor` |
| Component definitions, defaults and simulation mappings | `packages/circuit-core/catalog.js` |
| Falstad conversion and diagnostics | `packages/circuit-core/falstad.js`, `falstad-xml.js`, `falstad-scopes.js` |
| Menu and editable example generation | `tools/generate_falstad_examples.mjs` |
| Document, electrical projection and commands | [Circuit core](../../packages/circuit-core/README.md) |
| Simulation scheduling and worker messages | [Worker protocol](WORKER-PROTOCOL.md) |
| Native engine pin, patches and build | [Engine guide](../../engine/README.md) |
| Editor behavior and symbol ownership | [Editor contract](EDITOR-CONTRACT.md) |

Use the [root README](../../README.md) for setup and deployment. The
[migration record](../migration/README.md) records historical build and numerical
evidence. Earlier plans and handoffs are available in Git history.

## Reproduce the parity reports

Generate the component source inventory and property audit with the pinned
submodule initialized.

```sh
python3 tools/inventory_legacy_catalog.py
node tools/audit_component_properties.mjs
```

The reports are written to `build/audit/`. Use the property audit's dump-type
matches to locate candidate implementations, then verify pins, options and
behavior in the editor, importer and worker.

Verify the saved examples and import behavior with the engine built.

```sh
node tools/generate_falstad_examples.mjs --check --report
node tools/audit_falstad_import.mjs
node tools/test_falstad_import.mjs
node tools/test_falstad_basics.mjs
node tools/test_falstad_subcircuits.mjs
node tools/test_adaptive_timestep.mjs
```

Run `pnpm examples:generate --report` after a change that affects saved examples.
Compare the blocker report before and after and check that any expected scope
channels still resolve. Run `pnpm check` for the full project checks or the
affected suites independently if an earlier suite fails.

## Verification checkpoint

The latest `pnpm check` passed 53 computational suites, the React production
build, server rendering, packaged-worker checks, and 39,067 engine reference
calls. Browser interaction checks have not been run.

Live subcircuit inspection follows the running parent worker through nested
instances. The analog divider and digital inverter fixtures each use two copies
of a shared model with different inputs and a second level of nesting. Tests
cover per-instance readings, persistent probe targets, continuous parent
scopes, save/reopen, deleted targets, and adding probes without clearing
existing samples. Bus-bit inspection reports voltage and logic state and adds
individual bit traces to the scope. The 74181 ALU and load-counter fixtures
cover native bit order, save/reopen, undo, clipboard, and unavailable bits after
width changes.

Scope support includes XY and I–V plots, FFT overlays, additional measurements,
saved display options, and bus-bit traces. The pinned library contains 26 XY
plots, 16 I–V plots, four FFT overlays, and ten wire-current traces. Focused
tests check the diode I–V and Lissajous axes, color and brightness inputs, an
embedded I–V scope, wire-current polarity through edit and reopen, and a 64 Hz
FFT tone. The importer restores 22 pinned slider assignments, shared slider
controls, bus readouts, and self-contained Falstad links through the common
import path. Subcircuit tests cover definitions-only import from XML and legacy
text, per-instance logic voltage through a nested inverter, and the LM317 and
TL431 regulators under representative loads.

The Unijunction Oscillator runs from 50 ps to 5 µs. In a 4–19 ms window, the
mean period measured at the capacitor's falling 3 V crossings was 718.85 µs
in Wires and 717.88 µs in pinned Falstad. The capacitor peaks were 5.95937 V
and 5.95939 V. The two extrema of the base-to-base voltage differed by at most
0.08 mV. Falstad playback speed was increased for the capture. Startup was
excluded because Wires uses the saved capacitor initial voltage and Falstad
resumes its saved running voltage. The test also compares scope timestamps
and values between one 6,000-step call and a sequence of 73-step batches.

The display pins in 7-Segment LED Decoder, 8-Bit Ripple Counter, Flash ADC and a
resistor-fed 3 × 2 LED matrix were compared with the pinned Falstad app at
101 sample times per circuit over 50 ms. The largest voltage difference was
5.5 × 10⁻²⁰ V. Focused tests check the decoder's ten digits, decimal display
bit order, custom logic voltage, both segment diode orientations, the
matrix's row-major currents and live display resizing. The counter and ADC
retain their eight and four scope channels respectively.

Cascading Ring Counters, LED Flasher and Gray Code Counter matched the pinned
Falstad app at every counter pin across 201 samples per circuit over 100 ms.
Traffic Light matched across 101 samples over 12 s. A three-bit parallel-load
counter at 3.3 V also matched across 101 samples over 50 ms, including load and
clear transitions. The focused tests cover pin order, clock inhibit, up/down
counting, saved outputs, live width edits and the four Gray Code scope traces.

The current adder, differentiator, integrator, rail-limited op-amp, ramp,
variable capacitor and variable inductor were compared with the pinned Falstad
app at 81 sample times per circuit over 20 ms, using a 5 µs timestep. The
largest sampled controlled-source pin voltage difference was 7.6 × 10⁻¹⁵ V.
The import suite also checks all four source types' polarity and live
expression edits, scope resolution, and saved XML slider targets.

The CCII+, CCII−, Inductor Simulator and Current Integrator examples matched
the pinned Falstad app at all conveyor pins at 101 sample times per circuit
over 25 ms. The comparison used a fixed 5 µs timestep and matched starting
conditions of 1 mV across the capacitors and zero inductor current. Focused
tests cover X/Y voltage tracking, ±1 current gain, live gain edits, the
inductor simulator's two voltage/current scope pairs and the integrator output
current trace. The integrator also restores its saved wire-current trace and
measures 50 mA at the input in the focused test.

The nine ordinary relay examples pass worker startup. The relay oscillator and
flip-flop have focused tests for switching and state retention. A comparison
with pinned Falstad sampled the oscillator over 265 ms and the idle flip-flop
over 110 ms with matched initial conditions. All sampled pin voltages agreed
to within 2 × 10⁻¹⁵ V.

The library also includes the nine 555 examples and the output-marker
geometry updates. All nine examples pass worker startup with their imported
scope channels. The square oscillator and a repeatably triggered monostable
matched the pinned Falstad app's output edge times over 40 ms. The import
regressions also cover timer placement, saved output, and active-low reset.

The saved Falstad library check passes all 367 menu entries across 366 distinct
files. A short worker run verifies startup; focused fixtures carry the numerical
comparisons and settings checks described above. Run `pnpm check` after changes
to reproduce the full computational, build, server-render and packaged-worker
verification.
