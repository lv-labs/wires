import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {adapter, document, editing, falstad, geometry, signals} from '../packages/circuit-core/index.mjs';
import {createEngine} from './engine_node_runtime.mjs';

const source = readFileSync(new URL('../engine/upstream/src/com/lushprojects/circuitjs1/public/circuits/ujtosc.txt', import.meta.url), 'utf8');
const {document: oscillator, diagnostics} = falstad.importText(source);
assert.ok(oscillator, JSON.stringify(diagnostics));
const {timeStep, minTimeStep} = oscillator.simulation;
assert.equal(timeStep, 0.0000049999999999999996);
assert.equal(minTimeStep, 5e-11);

const xml = '<cir f="64" ts="0.000005" mts="0.00000005"><r x="0 0 64 0"/></cir>';
assert.deepEqual(falstad.importText(xml).document.simulation, {timeStep:5e-6,minTimeStep:5e-8});
assert.deepEqual(falstad.importText('$ 64 0.000005 10 50 5\nr 0 0 64 0 0 100').document.simulation,
  {timeStep:5e-6,minTimeStep:5e-11});
for (const malformed of [xml.replace('0.00000005','0.00005'), xml.replace('0.00000005','0'), xml.replace('f="64"','f="192"')]) {
  assert.equal(falstad.importText(malformed).document, null);
}
const invalid = structuredClone(oscillator);
invalid.simulation.minTimeStep = Infinity;
assert.throws(() => document.validate(invalid), /Minimum timestep/);
assert.throws(() => adapter.compile(invalid), /Minimum timestep/);

const compiled = adapter.compile(JSON.parse(JSON.stringify(oscillator)));
const projection = JSON.parse(compiled.canonical);
assert.deepEqual(projection.simulation, oscillator.simulation);
assert.equal(adapter.fromProjection(projection, oscillator.id).canonical, compiled.canonical);
const {channels, unresolved} = geometry.scopeChannels(oscillator);
assert.deepEqual(unresolved, []);
const recorder = signals.create();
const transistor = oscillator.electrical.components.find(({kind}) => kind === 'unijunction');
const descriptors = recorder.setChannels([...channels, {
  id:'base-difference', label:'B1 − B2',
  positive:{componentId:transistor.id,pinId:'base1'}, negative:{componentId:transistor.id,pinId:'base2'},
}]);
const session = adapter.createSession(createEngine());
session.installProjection(projection, oscillator.id);

const total = 6000;
const single = session.step(total, descriptors);
const {times, values} = single.sampleBatch;
assert.equal(times.length, total);
const voltage = values[channels.find(channel => channel.label === 'Capacitor voltage').id];
const sizes = times.slice(1).map((t,i) => t-times[i]);
for (const dt of sizes) assert.ok(dt >= minTimeStep - 1e-16 && dt <= timeStep + 1e-16);
const reduced = sizes.findIndex(dt => dt < timeStep / 2);
assert.ok(reduced >= 0, 'Oscillator reduces the time step during switching');
assert.ok(sizes.slice(reduced).some(dt => Math.abs(dt-timeStep)<1e-16), 'The solver grows back to the maximum');
assert.ok(single.time > .015 && single.time < total*timeStep);
assert.ok(Math.abs(times.at(-1)+single.timeStep-single.time)<1e-16);

session.reset();
const batches = [];
for (let remaining = total; remaining > 0; remaining -= 73) {
  const frame = session.step(Math.min(73,remaining), descriptors);
  const previous = batches.at(-1);
  if (previous) assert.ok(Math.abs(frame.sampleBatch.times[0]-previous.time)<1e-16);
  assert.ok(recorder.append({...frame,sessionId:'adaptive',circuitRevision:1,runEpoch:1}));
  batches.push(frame);
}
assert.deepEqual(batches.flatMap(frame => frame.sampleBatch.times), times);
for (const {id} of descriptors) assert.deepEqual(batches.flatMap(frame => frame.sampleBatch.values[id]), values[id]);
assert.equal(recorder.count, total);

// Validate the optional native setting and clearing it on a live update too.
const resistor = falstad.importText('<cir f="64" ts="0.000005" mts="0.00000005"><R x="0 0 0 -32"/><r x="0 0 64 0"/><g x="64 0 64 16"/></cir>').document;
session.loadDocument(resistor);
const before = session.step(3).time;
resistor.simulation = {timeStep:1e-6};
const fixed = JSON.parse(adapter.compile(resistor).canonical);
assert.equal(session.updateProjection(fixed, resistor.id).appliedAtTime, before);
assert.equal(session.step(1).timeStep, 1e-6);
assert.equal(session.reset().timeStep, 1e-6);

// Falstad 0971995d9af1, bundled ujtosc.txt, sampled with ontimestep at getTime() - getTimeStep().
// Only the Falstad playback speed field was changed (iter count 20). Skip startup
// because Falstad resumes the saved running capacitor voltage and Wires starts
// from the configured initial voltage. The variable-step sequences may differ.
const indices = times.flatMap((time,i) => time >= .004 && time < .019 ? [i] : []);
const discharges = indices.filter(i => voltage[i-1] > 3 && voltage[i] <= 3).map(i => times[i]);
assert.equal(discharges.length, 21);
const period = (discharges.at(-1)-discharges[0])/(discharges.length-1);
const capacitorPeak = Math.max(...indices.map(i => voltage[i]));
const baseDifference = indices.map(i => values['base-difference'][i]);
assert.ok(Math.abs(period-.0007178825607300047)<3e-6, `Pinned Falstad oscillation period: ${period} s`);
assert.ok(Math.abs(capacitorPeak-5.9593928260080355)<.002, `Pinned Falstad capacitor peak: ${capacitorPeak} V`);
assert.ok(Math.abs(Math.max(...baseDifference)-(-6.782090686490703))<.002);
assert.ok(Math.abs(Math.min(...baseDifference)-(-9.221922238929368))<.002);

// The voltage recorder samples at its native cadence and keeps the actual
// times of those samples even as the solver takes smaller steps in between.
const editor = editing.create(oscillator);
const dataId = editor.addComponent('dataExport', 2500, 2500);
editor.connect({kind:'pin',componentId:dataId,pinId:'in'}, {kind:'pin',componentId:transistor.id,pinId:'emitter'});
session.loadDocument(editor.document);
const recorded = session.step(1000,[{id:'emitter',positive:{componentId:transistor.id,pinId:'emitter'},negative:null}]);
const capture = session.readCapture(dataId);
assert.equal(capture.times.length, capture.values.length);
const recordedVoltages = new Map(recorded.sampleBatch.times.map((time,i) => [time,recorded.sampleBatch.values.emitter[i]]));
assert.ok(capture.times.every((time,i) => recordedVoltages.get(time)===capture.values[i]));
console.log('Adaptive timestep passed: saved bounds, scope and capture timestamps, batch-independent traces, live settings, and pinned Falstad waveform measurements.');
