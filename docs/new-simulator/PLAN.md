# Falstad parity plan

Both parity goals use the pinned Falstad version as the baseline.

- **Full component parity.** Users can place, wire, edit and simulate every
  Falstad component and variant, with equivalent pins, defaults, properties,
  models and electrical behavior. Verify components even when no bundled
  example uses them.
- **Full example parity.** Every pinned Falstad example opens as an editable
  Wires document under its original Circuits submenu, reproduces the reference
  circuit behavior, and restores its scopes and saved controls.

Use the same import path for user-saved Falstad circuits and extend coverage
with real exports from maintained public releases and older user saves.

## Checkpoint

All 367 pinned Circuits menu entries open and pass the worker startup check,
across 366 distinct files. The component menu has three unavailable entries,
excluding drag commands. External Audio Input, Data Input and JavaScript Voltage
are deferred. The enabled examples still need broader verification of simulation
behavior and saved settings. [Import coverage](FALSTAD-IMPORT.md) documents the supported
formats and known limitations.

The source inventory found 141 component menu classes. The property audit
parsed 137 of them and found 50 with no matching Wires dump type. The four
unparsed classes and the matches need manual review. Each implementation needs
verification in the editor, importer and worker before it counts toward parity.
The [handoff](HANDOFF.md) lists the inventory commands.

Text and XML import now map SCRs, DIACs and TRIACs to existing editable
components and native models. Both SCR examples and the TRIAC dimmer pass
startup checks. The dimmer's saved RMS and range display settings are restored.

The native 555 timer supports editable placement, legacy text and XML
imports, and saved output voltage. All nine previously blocked 555 examples
open with their imported scopes. The square oscillator and a monostable
driven by a repeatable trigger matched the pinned Falstad app's output edge
times over 40 ms. Separate tests cover active-low reset and live pin edits.

Ordinary relays use the native coil and contact model. All nine previously
blocked relay examples open. The regression tests cover the oscillator's
pickup, travel time and period, the flip-flop's latched state after button
release, and edits to pole count with an energized coil. With matched starting
conditions, the oscillator and flip-flop pin voltages matched the pinned
Falstad app to within 2 × 10⁻¹⁵ V at the sampled points.

Both second-generation current conveyors are available for placement and
text/XML import. All eight formerly blocked conveyor examples pass worker
startup. The saved wire-current traces in VCCS, Current Integrator, and
Current-Controlled Voltage Source are restored.

VCVS, VCCS, CCVS and CCCS are available for placement and text/XML import.
All twelve Controlled Sources examples pass worker startup. The current adder,
variable capacitor and variable inductor restore their four XML slider
assignments. The multiplier and full rectifier restore their saved range fitting.

Ring counters, binary up/down counters, and parallel-load counters with discrete
pins support placement, editing and text/XML import. Cascading Ring Counters,
LED Flasher, Traffic Light and Gray Code Counter pass worker startup.

Decimal displays accept 1–16 discrete bits. Segment displays support 7, 14 and
16 segments with logic, common-anode or common-cathode inputs. LED arrays accept
2–16 rows and columns in text and XML. 7-Segment LED Decoder, 8-Bit Ripple Counter and
Flash ADC pass worker startup.

Multiplexers, demultiplexers, ADCs, DACs and segment decoders now support
individual pins. The native models also cover the analog multiplexer, phase
comparator, VCO, monostable, both shift registers, sequence generator, delay
buffer, tristate buffer, gyrator, crossover switch and crystal. Capacitors now
accept series resistance, including in both crystal oscillator examples. The
regression suite checks pin order, select and strobe behavior, converted
voltages, logical blanking, clock edges and delay, switch positions, and
text/XML import. Changing pulse, sequence or shift-register settings restarts
that element while keeping the rest of the circuit running.

Routed wires avoid component bodies when a clear route is available. Separate
relay coils, contacts, time-delay relays, and motor protection switches are
editable and use the native relay state models. Label links survive edits to
the running circuit. The native analog parts now include NPN and PNP
Darlington pairs, the unijunction transistor, transistor-level op amps, the
ground/Hi-Z comparator, OTA, and optocoupler. Unijunction Oscillator runs with
its saved adaptive timestep bounds. Simulation settings can enable adaptive
timestepping and edit the bounds on any Wires circuit.

Custom logic imports inline Falstad model definitions and evaluates the same
pin patterns and output rules. Its LED Array example now runs. SRAM, ROM, and
the bidirectional transceiver support individual pins. SRAM can preserve
writes on reset or restore the document's initial contents.

The example library now includes Resistor Cube, Delta-Sigma ADC, Switch-Tree
DAC, QAM-256, Light Bulb, 3-Phase Motor, Lissajous Figures, both checkerboards,
and Smiley. Import handles numeric voltage-source tags, inverted sawtooth
sources, four-bit latches with saved outputs, and the motor's six native posts.
Lissajous Figures, both checkerboards, and Smiley restore their saved XY plots,
including brightness and color sources where present. The diode and tunnel-diode
I–V plots, FFT overlays, embedded scopes, and saved scope readouts also open
with their imported settings.

Early Effect opens with its named transistor model. The three core saturation
examples use editable inductor and transformer saturation currents. The three
inductive kickback examples preserve their initial switch positions and use the
native capacitor discharge when a closed switch bypasses a capacitor.

The Norton amplifier (LM3900) is available for placement and XML import. All
three Norton examples pass worker startup and retain their scope channels.

Bus Input and Bus Splitter are placeable and importable. Width follows the
connected grouped pins through wires and net labels. Instruction displays,
parallel-load counters, multiplexers, four-bit adders and ROMs support grouped
pins. The 74181 ALU passes startup and its instruction display decodes the
initial selection.

Nested XML subcircuits preserve scalar and grouped terminals. Double-click an
instance to edit its internal circuit, then apply the edits to that instance.
The nested Full Adder, Full Rectifier, Brent–Kung Adder and all five TD4 examples
pass worker startup. Focused tests check the nested adder sum, saved edits, bus
bit order through two instances, and TD4 Counter register changes. D and T
flip-flops support asynchronous set and reset. JK supports asynchronous reset.
Phase Comparator Internals now passes worker startup.

Add → Subcircuits → Subcircuit Instance creates a circuit with named scalar
terminals or places a copy of a subcircuit already on the sheet.
It can also save a named shared model without placing an instance. Saved models
appear by name in the Subcircuits menu and live in the circuit JSON. Editing a
shared model updates its linked instances in one undoable edit. An instance can
keep its edits as an independent circuit.

File → Create Subcircuit saves a shared model from the selection or the whole
sheet. Labeled nodes define the external terminals and their placement suggests
the pin layout. Internal-node labels stay inside the model. Extraction preserves
the selected wiring, grouped terminals, and nested model dependencies.

## Remaining work

The work below describes the remaining parity gaps. Live inspection, scope
probing inside nested instances, and per-bit bus inspection are implemented and
covered by focused tests.

### Subcircuit workflows

| Pinned Falstad workflow | Remaining work in Wires |
| --- | --- |
| Create a named model from the whole sheet or a selection, using labeled nodes as terminals | Extraction, internal labels, side and bus inference, and nested dependencies are covered. Custom pin layout editing is implemented. |
| Save a model for this circuit, this session, or across sessions | Circuit-local models have stable IDs and appear in Add before any instances exist. Session and persistent libraries and safe deletion remain open. |
| Place an instance of a named model, change its model, edit the model for all instances, or save a copy | Placement, shared editing, independent copies, clipboard, undo and save/reopen are covered. Model switching preserves wired terminals with matching labels and widths. |
| Edit a symbol's pin layout, show its name, and annotate clock or active-low pins | Shared models support all four sides, slot changes, show-name control, and clock, inversion and overbar markings, including the label conventions. Moving an existing scalar or grouped pin preserves electrical identity. Editing bus widths remains open. |
| Inspect an instance's live internals, terminal values, and grouped wire bits | Implemented. The read-only schematic follows the parent simulation through nested instances, reports voltages and component terminal currents, and adds instance-specific internal and bus-bit signals to the parent scope. Tests cover save/reopen and removed targets. |
| Set an instance's high logic voltage | XML `hv` and the instance editor apply the override recursively. Linked siblings keep their own settings. |
| Load subcircuit definitions only, or open a saved circuit containing definitions and instances | File import adds reusable definitions without replacing the sheet. Tests cover legacy text `.` and `410`, nested XML `ccm` and `cc`, and save/reopen. Broaden coverage of legacy component records and instance state. |
| Place the built-in LM317 and TL431 models | Both presets use the pinned definitions and load from a saved model name alone. Focused worker tests check regulation under two loads each. Direct comparison with the upstream app remains open. |

## Work in order

1. **Close component and example gaps in batches.** Use the component inventory
   and example blocker report to choose each batch. Controlled sources and counters
   are common blockers. Include component
   variants, custom models, subcircuits, and solver or preflight limitations
   where they block valid circuits. Track components and options outside the
   example library as well. Compare representative electrical behavior with
   Falstad and regenerate the library under its original headings.
2. **Extend numerical and settings parity.** XY, I–V, FFT, embedded scopes,
   wire and terminal currents, power, saved scope readouts, sliders and adaptive
   timestepping are implemented. Compare more representative waveforms, scope
   settings, controls and targets against pinned Falstad and real exports.
3. **Validate users' saved circuits.** Pasted text, files and self-contained
   `cct` and `ctz` links use the same importer, with local link decoding. Add
   versioned fixtures for older text saves, modern XML, unusual geometry, custom
   models and nested circuits. Invalid imports must leave the open circuit intact
   and identify the blocking record or option.

## Release checks

- For each component and variant, verify placement, pin mapping, editable
  properties and defaults, text/XML import where applicable, save/reopen, and
  worker behavior against the Falstad reference. Add focused fixtures for
  components or options the bundled examples do not exercise.
- Require every pinned menu entry to open under its original headings and every
  nonblank example to simulate with its saved scopes and controls. Check user
  exports against the same graph, worker and saved-workspace checks.
- Track conversion, worker startup, numerical comparisons and settings fidelity
  independently. A short startup run cannot establish waveform accuracy. Compare
  representative circuit traces and control responses against Falstad with
  documented time windows and tolerances.
- Keep unsupported settings visible in diagnostics until covered. Confirm a Wires
  save/reopen retains the imported circuit, scopes and controls. Use separate
  interaction checks for rendering and pointer behavior.
- Exercise live controls with a filled scope. Verify simulated time and the
  displayed scope timeline keep advancing during a sustained drag and after
  the scope window fills.
- Preserve the pinned upstream boundary, native solver behavior, stable document
  IDs and explicit connectivity. See the [engine guide](../../engine/README.md)
  and [editor contract](EDITOR-CONTRACT.md).

Analysis tools, simulation-time automation and desktop packaging remain outside
the current parity milestone. [Handoff](HANDOFF.md) lists commands and the latest
verification results.
