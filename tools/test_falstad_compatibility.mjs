import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { adapter, catalog, falstad, geometry } from '../packages/circuit-core/index.mjs';
import { createEngine } from './engine_node_runtime.mjs';

const session = adapter.createSession(createEngine());

function parse(text) {
  const { document, diagnostics } = falstad.importText(text);
  assert.ok(document, JSON.stringify(diagnostics));
  return document;
}

for (const [numericTag, letter] of [['82', 'R'], ['118', 'v']]) {
  const record = ' 0 0 0 -32 0 1 100 2 .5 0 .5';
  assert.deepEqual(parse(numericTag + record).electrical, parse(letter + record).electrical);
}

const fallingRamp = parse('<cir ts=".0001"><R x="0 0 -32 0" wf="4" fr="100" maxv="-2.5" bias="2.5"/></cir>');
assert.equal(fallingRamp.electrical.components[0].parameters.waveform.amplitude, -2.5);
session.loadDocument(fallingRamp);
const firstRamp = session.step(10).pinVoltages.c2.p;
const secondRamp = session.step(10).pinVoltages.c2.p;
assert.ok(Math.abs(firstRamp - secondRamp - .5) < 1e-12, 'Imported sawtooth falls by 0.5 V per millisecond');

const coldLamp = parse(`181 0 0 96 0 0 293 100 120 .4 .4
R 0 0 -32 0 0 0 40 120 0 0 .5
g 96 0 96 32 0`);
assert.equal(coldLamp.electrical.components[0].parameters.initialTemperature, 293);
session.loadDocument(coldLamp);
const coldCurrent = session.step(10).componentCurrents.c1;
const warmCurrent = session.step(10).componentCurrents.c1;
assert.ok(coldCurrent > warmCurrent && warmCurrent > 0, 'Lamp current falls as the filament warms');

const savedLatch = parse('168 0 0 64 0 8198 4 3.3 3.3 0 3.3 0\nR 0 128 -32 128 0 0 40 0 0 0 .5');
const latchOutputs = ({O0, O1, O2, O3}) => [O0, O1, O2, O3];
assert.deepEqual(savedLatch.electrical.components[0].parameters, {highVoltage: 3.3, initialValue: 5, edgeTriggered: false});
session.loadDocument(savedLatch);
assert.deepEqual(latchOutputs(session.step(10).pinVoltages.c1), [3.3, 0, 3.3, 0]);
const xmlLatch = parse(`<cir>
  <Latch x="0 0 64 0" f="4" bi="4" hv="3.3" v4="3.3" v6="3.3" bo="1"/>
  <R x="0 0 -32 0"/>
  <R x="0 128 -32 128" maxv="3.3"/>
</cir>`);
session.loadDocument(xmlLatch);
assert.deepEqual(latchOutputs(session.step(10).pinVoltages.c2), [3.3, 0, 0, 0], 'LSB-first load connects the top row to I0');

for (const [end, posts] of [
  ['64 0', [[0,-32],[64,32],[0,0],[64,0],[0,32],[64,-32]]],
  ['-64 0', [[0,32],[-64,-32],[0,0],[-64,0],[0,-32],[-64,32]]],
  ['0 64', [[-32,0],[32,64],[0,0],[0,64],[32,0],[-32,64]]],
  ['0 -64', [[32,0],[-32,-64],[0,0],[0,-64],[-32,0],[32,-64]]],
]) {
  const motor = parse([
    `427 0 0 ${end} 0 .067 .032 .0294 .0297 .0287 .05 .067`,
    ...posts.map(([x, y], index) => `R ${x} ${y} ${x} ${y - 16} 0 0 40 ${index + 1} 0 0 .5`),
  ].join('\n'));
  session.loadDocument(motor);
  const voltages = session.step(20).pinVoltages.c1;
  for (const [index, pin] of ['U1','U2','V1','V2','W1','W2'].entries()) {
    assert.ok(Math.abs(voltages[pin] - index - 1) < 1e-10, `Motor facing ${end}: ${pin}`);
  }
}
const motorXml = parse('<cir><ThreePhaseMotor x="0 0 64 0" rs=".067" rr=".032" j=".067"/></cir>');
const motorText = parse('427 0 0 64 0 0 .067 .032 .0294 .0297 .0287 .05 .067');
assert.deepEqual(motorXml.electrical.components[0].parameters, motorText.electrical.components[0].parameters);

const circuits = new URL('../engine/upstream/src/com/lushprojects/circuitjs1/public/circuits/', import.meta.url);
const example = file => parse(readFileSync(new URL(file, circuits), 'utf8'));

const early = example('early.txt');
const earlyModel = early.electrical.components.find(component => component.parameters.model?.name === 'early').parameters.model;
assert.equal(earlyModel.forwardEarlyVoltage, 50);
assert.equal(earlyModel.reverseEarlyVoltage, 0);
assert.equal(earlyModel.beJunctionPotential, .75);
const modelXml = '<tm nm="test BJT" is="1e-13" ne="1.5" nc="2" nf="1" nr="1" br="1" vaf=".02" ikf="4" cjc="2e-12"/>';
const xmlTransistors = parse(`<cir>
  <t x="0 0 64 0" mo="test BJT"/>
  <t x="0 96 64 96" mo="test BJT"/>
  ${modelXml}
</cir>`);
const [firstBjt, secondBjt] = xmlTransistors.electrical.components;
assert.deepEqual(firstBjt.parameters.model, secondBjt.parameters.model);
assert.equal(firstBjt.parameters.model.forwardEarlyVoltage, 50);
assert.equal(firstBjt.parameters.model.forwardRollOff, .25);
assert.equal(firstBjt.parameters.model.bcCapacitance, 2e-12);
assert.equal(falstad.importText('<cir><t x="0 0 64 0" mo="missing"/></cir>').document, null);
assert.match(falstad.importText(`<cir>${modelXml}${modelXml}</cir>`).diagnostics[0].message, /duplicate/);
function collectorCurrent(model) {
  const circuit = parse(`t 0 0 64 0 0 1 0 0 100 ${model}
R 0 0 -32 0 0 0 40 .7 0 0 .5
R 64 -16 96 -16 0 0 40 10 0 0 .5
g 64 16 64 48 0
32 early 0 1e-13 0 0 1.5 0 0 2 1 1 .02 0 1`);
  session.loadDocument(circuit);
  return -session.step(100).componentCurrents.c3;
}
assert.ok(collectorCurrent('early') > collectorCurrent('default') * 1.15);

for (const file of ['inductkick.txt', 'inductkick-snub.txt', 'inductkick-block.txt']) {
  const circuit = example(file);
  const [contact] = circuit.electrical.components.filter(component => component.kind === 'switch');
  const capacitor = circuit.electrical.components.find(component => component.kind === 'capacitor' && component.parameters.capacitance === 5e-10);
  const voltage = frame => frame.pinVoltages[capacitor.id].b - frame.pinVoltages[capacitor.id].a;
  assert.equal(capacitor.parameters.seriesResistance, undefined);
  session.loadDocument(circuit);
  assert.equal(voltage(session.step(100)), 0);
  session.setSwitch(contact.id, false);
  assert.ok(voltage(session.step(1)) > 1, `${file}: opening the contact produces a transient`);
  session.setSwitch(contact.id, true);
  assert.equal(voltage(session.step(1)), 0);
}
const sourceLoop = parse('R 0 0 -32 0 0 0 40 5 0 0 .5\nc 0 0 96 0 0 1e-6 0 0\ng 96 0 96 32 0');
assert.throws(() => adapter.compile(sourceLoop), /ideal capacitor\/source loop/);

for (const [file, kind, current] of [['satcore-inductor.txt', 'inductor', .3], ['satcore-transformer.txt', 'transformer', .5]]) {
  const saturated = example(file);
  const magneticPart = saturated.electrical.components.find(component => component.kind === kind);
  assert.equal(magneticPart.parameters.saturationCurrent, current);
  const source = saturated.electrical.components.find(component => component.kind === 'voltageSource');
  session.loadDocument(saturated);
  const saturatedFrame = session.step(2000);
  delete magneticPart.parameters.saturationCurrent;
  const { canonical } = adapter.compile(saturated);
  const liveEdit = session.updateProjection(JSON.parse(canonical), saturated.id);
  assert.equal(liveEdit.appliedAtTime, saturatedFrame.time);
  assert.ok(Number.isFinite(session.step(1).componentCurrents[source.id]));
  session.loadDocument(saturated);
  const linearCurrent = session.step(2000).componentCurrents[source.id];
  assert.ok(Math.abs(saturatedFrame.componentCurrents[source.id] - linearCurrent) > 1e-3, `${file}: saturation changes source current`);
}
const xmlMagnetics = parse('<cir><l x="0 0 96 0" isat=".3"/><T x="0 96 96 96" isat=".5"/></cir>');
assert.deepEqual(xmlMagnetics.electrical.components.map(component => component.parameters.saturationCurrent), [.3, .5]);

const feedbackCircuit = `R -320 -16 -352 -16 0 1 500 .5 3 0 .5
r -320 -16 0 -16 0 100000
r 96 0 0 16 0 100000
r 96 0 96 96 0 10000
g 96 96 96 128 0`;
// Expand Falstad's NortonAmpElm model independently into two diodes, a CCCS,
// and an op amp with the same ground-referenced output and feedback network.
const expandedNorton = `215 -192 -16 -128 -16 0 2 -a
w 0 -16 -192 -16 0
d -192 16 -192 128 2 default
g -192 128 -192 160 0
w 0 16 -96 -16 0
g -96 16 -96 48 0
d 0 16 0 128 2 default
g 0 128 0 160 0
a 128 32 224 32 8 12 0 1000000 0 0 100000
w 128 16 0 16 0
g 128 48 128 80 0
w 224 32 96 0 0`;
const norton = parse(`${feedbackCircuit}\nnor 0 0 96 0 0`);
const reference = parse(`${feedbackCircuit}\n${expandedNorton}`);
const referenceSession = adapter.createSession(createEngine());
session.loadDocument(norton);
referenceSession.loadDocument(reference);
const nortonId = norton.electrical.components.find(component => component.kind === 'nortonAmp').id;
const mirrorId = reference.electrical.components.find(component => component.kind === 'cccs').id;
const referenceAmpId = reference.electrical.components.find(component => component.kind === 'opamp').id;
for (let sample = 0; sample < 101; sample++) {
  const actual = session.step(20).pinVoltages[nortonId];
  const expected = referenceSession.step(20).pinVoltages;
  assert.ok(Math.abs(actual.plus - expected[mirrorId].aPlus) < 1e-10);
  assert.ok(Math.abs(actual.minus - expected[referenceAmpId].minus) < 1e-10);
  assert.ok(Math.abs(actual.out - expected[referenceAmpId].out) < 1e-10);
}
for (const [file, channels] of [['norton-invert.txt', 2], ['norton-noninvert.txt', 2], ['norton-saw.txt', 1]]) {
  const circuit = example(file);
  const amplifier = circuit.electrical.components.find(component => component.kind === 'nortonAmp');
  assert.equal(amplifier.parameters.swapInputs, true);
  const pins = catalog.componentPins(amplifier);
  assert.ok(pins.plus[1] > pins.minus[1]);
  assert.equal(geometry.scopeChannels(circuit).channels.length, channels);
  session.loadDocument(circuit);
  assert.ok(Number.isFinite(session.step(100).pinVoltages[amplifier.id].out));
}

console.log('Falstad compatibility passed: source tags and ramps, lamp warm-up, latch state and bit order, motor terminals, transistor models, switch shorts, core saturation, and the Norton amplifier.');
