# Falstad text and XML import

The **Circuits** menu follows the pinned Falstad `setuplist.txt` hierarchy and
ordering. Available entries open editable Wires documents. The menu retains
disabled entries for circuits that still need compatibility work. The existing
Wires examples are under **File → Open example**.

Use **File → Import Falstad…** to paste Falstad's exported text or XML and inspect
line-numbered diagnostics before importing. **File → Open from file…** also accepts `.txt`, `.xml`
and `.cir` alongside Wires JSON. **File → Open from link…** accepts self-contained
Falstad `cct` and `ctz` links. The editor checks the normalized graph before any
of these routes replaces the current circuit. Errors leave the current circuit
in place. File and link imports display any warnings after opening the circuit.
Successful imports remain ordinary editable Wires JSON documents.

The pure API is `core.falstad.importText(text, {id, title})`, returning
`{document, diagnostics}`. Any error returns `document: null`; warnings explicitly
identify omitted presentation settings or reset-state semantics. Both package
entry points expose the same API. Files need not contain a `$` header; omitted
headers use the native 5 µs default.

## Supported imports

- `r`, `c`, `209`, `l`: resistor, linear and polarized capacitors, and inductors.
  Import preserves integration mode, capacitor series resistance and inductor
  saturation current.
- `v`, `R` and their numeric aliases `118`, `82`: DC, sine, square, triangle,
  sawtooth, pulse and one-terminal rails. Import preserves source phase, old
  cosine flags, legacy pulse-duty defaults and inverted sawtooth ramps.
- `g`, `i`, `s`, `S`: ground, current source, SPST/push and two-throw SPDT switches.
- `172`, `174`: variable voltage and potentiometers, including native post geometry.
- `a`: small/large, swapped and low/explicit-gain op-amps, all orthogonal directions.
- XML `nor`: the Norton amplifier (LM3900) with native input placement, small
  symbols, and swapped input options. The worker loads Falstad's fixed internal
  circuit and recalculates internal voltages at startup.
- `d`, `z`, `162`: diodes, Zeners and LEDs with bundled and legacy models.
  LEDs retain their RGB values and brightness current.
- `O`, `L`, `M`: output markers, logic inputs including momentary controls,
  and logic outputs.
- `t`: orthogonal NPN and PNP transistors with built-in or named custom models,
  beta and native terminal placement. Model definitions use `32` in text and
  `tm` in XML. The simulator recalculates junction voltages at startup.
- `x`, `b`, `423`: editable sheet annotations, including multiline text,
  overlines, boxes, and lines.
- `170`, `n`, `R` with waveform 6, `A`, `200`, `201`: sweep, noise, antenna,
  AM and FM sources. Sweep preserves linear/logarithmic and bidirectional modes.
- `I`, `p`, `211`: inverter, voltage probe and audio output. Voltage probes preserve
  input resistance, reading mode, unit scale, and display flags.
- `f`, `j`: orthogonal N- and P-channel MOSFETs and JFETs, including threshold,
  beta, MOSFET body terminals, body diodes, and source/drain flip settings.
- `150`–`154`, `431`: AND, NAND, OR, NOR, XOR and XNOR gates with up to eight
  inputs, Schmitt and inverted input options, propagation delay, and saved
  initial output voltage. Gate input positions follow the original small or
  large symbol spacing.
- `171`, XML `tl`: lossless transmission lines with original return and signal
  posts, width-derived placement, impedance, and propagation delay. The native
  solver checks that both returns stay near zero voltage during simulation.
- `T`, `169`: transformers with winding orientation and integration mode.
  Two-winding transformers also preserve secondary phase reversal and core
  saturation. Center-tapped transformers use the linear model. Winding currents
  start at zero.
- `159`, `160`, `182`, `183`: analog SPST/SPDT switches and Schmitt triggers.
- `155`, `156`, `193`: D, JK and T flip-flops with saved output state, chip
  orientation and optional asynchronous reset. D and T also support set.
  D and JK support active-low asynchronous inputs.
- `168` / XML `Latch`: four-bit latches and registers with discrete pins,
  level or edge triggering, chip orientation, logic voltage and saved outputs.
- `m`, `368`, `370`, `419`: memristors, test points, ammeters and four-bit
  decimal displays. Test-point readouts use the Wires modes for voltage, RMS,
  maximum, minimum, peak-to-peak, and binary.
- `173`, `175`, `176`, `181`, `187`: triodes, tunnel diodes, default-model
  varactors, lamps with starting temperatures from 293 K to 5000 K,
  and spark gaps. Varactors start at zero bias.
- `427` / XML `ThreePhaseMotor`: orthogonal six-terminal motors with editable
  winding resistance and inductance, mutual inductance, friction and inertia.
- `165` / XML `Timer` imports the native 555 timer, including its small and
  transformed layouts, optional reset and ground pins, pin numbering and saved
  output voltage.
- `178` / XML `rl` imports ordinary relays with one to four poles, coil
  current and contact position, pickup and release thresholds, travel time,
  contact pulldowns, and all three coil layouts. XML built-in and custom
  `rlm` model values become editable settings on each relay.
- `177`, `203`, `206`: SCRs, DIACs and TRIACs with saved trigger, holding and
  resistance settings. SCR and TRIAC gate posts follow the original layout.
  Saved SCR bias and TRIAC conduction state reset with a diagnostic.
- `207` and XML `ln`: labeled nets. XML `rw` wires preserve routed bends.
- XML `bli`, `bs` and `ins`: Bus Input, Bus Splitter and instruction displays.
  Wires and matching labels carry the width of the connected grouped ports.
  Use a splitter to wire individual bits to a component. Grouped ports are also
  supported on parallel-load counters, multiplexers, four-bit full adders and ROMs.
  Saved wire readouts preserve voltage and current on scalar wires and decimal
  and hexadecimal values on buses.
- XML `ccm` and `cc`, and legacy text `.` and `410`: subcircuit definitions and
  instances. XML supports scalar and grouped terminals, saved gate outputs,
  and instance logic voltage. Legacy imports support scalar terminals and
  instance settings for supported component records. **File → Import subcircuit
  models…** adds definitions to the current circuit. The LM317 and TL431 presets
  also load when a file references them by name without including a definition.

Posts at identical original coordinates become one explicit junction. Wires join
only their endpoints: interior contacts and wire crossings do not invent nodes.
Op-amp posts come from upstream geometry, independently of the new artwork's
polarity. The first voltage source's first post is explicitly grounded when
Falstad's no-ground/no-rail fallback applies. Layout is scaled uniformly to leave
room for fixed Wires symbols and to survive editor grid preparation unchanged.
Electrical connections are established before layout adaptation.

Capacitors and inductors start at saved **initial** values and report when a
saved running value differs. Hints (`h`) still produce warnings.
The adaptive timestep flag preserves the maximum and minimum from the text
header or XML `ts` and `mts` attributes. The Simulation settings dialog can
change the bounds or switch between fixed and adaptive timestepping.
Unknown records, unsupported flags or model definitions, automatic DC operating
point and diagonal op-amps/SPDT switches block import.
Diagonal two-pin parts retain their original connections using orthogonal Wires
symbols and leads.

XML exports use the same supported component set, including `VarRail` and `pt`.
The DOM-free XML reader decodes Falstad's escaped attributes, validates structure, preserves
source line diagnostics and maps XML defaults separately from legacy text defaults.
Unsupported XML components and attributes produce specific errors. DTDs and entity
declarations are rejected. XML and legacy text sliders (`adj`, `&`, and `38`)
restore independent controls for resistance, capacitance, inductance, transistor
beta, potentiometer resistance, source voltage or current, frequency, and duty
cycle. Periodic voltage sources also support amplitude and offset sliders.
Named XML phase sliders convert degrees to radians. Duty cycle uses a fraction
on the Wires slider, with endpoints just inside 0 and 1. Shared assignments
restore one control with each property's own range and scale. Moving the
control applies all linked changes in a single undoable edit. Unsupported
targets produce diagnostics.

VCVS, VCCS, CCVS and CCCS preserve their input count and output expression in
both formats. Current-controlled models use their built-in current-sensing
terminal pairs. The SPICE option that senses current through a separate voltage
source is unsupported.

Ring counter (`163`), binary counter (`164`) and counter with load (`421`)
records preserve saved outputs, width, native pin positions and supported
clock/reset options. XML also preserves the selected order of discrete pins.
Parallel-load counters also support grouped input and output ports.

Decimal display (`419`, XML `dd`) preserves 1–16 discrete bits, radix,
logic voltage and XML bit order. Segment display (`157`, XML `ssd`) preserves
7, 14 or 16 segments, the decimal point or colon, and logic or diode inputs.
LED arrays (`405`, XML `LEDArray`) preserve 2–16 rows and columns and their
native terminal positions. Bus display pins are unsupported.

Scopes import from legacy text, multi-plot text, and XML. Wires restores pane
grouping, trace labels and polarity, time and vertical divisions, manual scale,
range fitting, AC coupling, and readouts. Voltage, component and terminal
current, power, capacitor charge, and supported resistance measurements can be
plotted. Wire current is available on scalar branches with an unambiguous
current.

Select a grouped wire and choose **Inspect bus bits**, or use that command in
the wire's context menu. The inspector shows each bit's voltage and its logic
state at the selected threshold. **Plot** samples that bit's voltage in the
oscilloscope. Bit 0 is the least significant bit. Traces survive save and reopen
and report when an edit removes the wire or changes its width so the selected
bit is unavailable.

XY and I–V plots use paired samples. XY plots can use additional traces for
brightness and color, and can fade the trail over the retained capture window.
FFT overlays support linear magnitude, relative decibels, and a voltage–current
phase readout. Undocked scopes in XML (`<Scope>`) and legacy text (`403`) become
sheet scopes and keep their positions and sizes. Explicit XML triggers map to
Wires triggers. Unsupported options produce diagnostics. Wires imports up to
32 traces.

## Measured coverage

Run `pnpm examples:generate` after building the worker to refresh the saved
library from the pinned circuits. The generator checks topology and trace
resolution after editor preparation, and runs each nonempty enabled example
with its imported channels for at least 100 worker steps. For transmission lines
it also steps past the longest configured propagation delay.
`node tools/generate_falstad_examples.mjs --check --report` verifies the saved
library and prints each disabled entry's first blocker.

All 367 menu entries pass worker startup, across 366 distinct files. Of those
files, 252 open with imported scope panes. The saved panes include 26 XY plots,
16 I–V plots, four FFT overlays, and ten wire-current traces. Unijunction
Oscillator runs with adaptive timestepping.
The separate `node tools/audit_falstad_import.mjs`
audit covers all 373 bundled files, including files outside the menu. A short worker run verifies
startup for the saved examples. Numerical parity needs circuit-specific checks.

`tools/test_falstad_import.mjs` checks topology, implicit ground, source polarity,
all orthogonal source/op-amp orientations, grid stability across every accepted
upstream file, constructor defaults, diode equations and rejection diagnostics.
It compares an imported upstream inverting amplifier and transformer against the
native engine and checks that the upstream divide-by-two circuit halves the
input frequency using the imported scope traces.
The suite runs in `pnpm check`.

All ten entries under **Circuits → Basics** import and step successfully from the
pinned legacy examples and independently serialized XML equivalents.
`tools/test_falstad_basics.mjs` derives the entry list from upstream `setuplist.txt`,
compares both formats' compiled graphs, verifies editor normalization and steps each
in the actual worker engine. It checks Ohm's Law currents and potentiometer-divider
voltage numerically. It does not verify live-browser exports or pointer interactions.

`tools/test_saved_falstad_imports.mjs` round-trips pinned exports and the saved
circuit fixtures through Wires JSON. It checks electrical topology, scope
grouping and triggers, slider settings, and sampled RC and divider waveforms.
The workspace tests also run the fixtures through `cct`, `ctz`, and Wires share
links and check that rejected imports leave the current document and undo
history intact.

See the [Falstad parity plan](PLAN.md) for remaining milestones and release checks.
