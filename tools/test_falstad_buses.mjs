import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { adapter, document, editing, falstad, geometry, signals } from '../packages/circuit-core/index.mjs';
import { createEngine } from './engine_node_runtime.mjs';

function parse(text) {
  const { document, diagnostics } = falstad.importText(text);
  assert.ok(document, JSON.stringify(diagnostics));
  return document;
}

const session = adapter.createSession(createEngine());
function install(document) {
  const model = editing.create(document, () => {}, {wireSections:true});
  model.replace(document);
  const { canonical } = adapter.compile(model.document);
  assert.equal(canonical, adapter.compile(document).canonical);
  session.installProjection(JSON.parse(canonical), document.id);
}

const split = parse(`<cir>
  <bli x="0 0 -32 0" bw="4" va="10" hi="3.3"/>
  <ln x="0 0 0 32" te="DATA"/>
  <ln x="96 0 96 32" te="DATA"/>
  <bs x="96 0 160 0" bi="4"/>
  <ins x="96 0 96 -64" bw="4">10=ten
  5=five</ins>
</cir>`);
const [input, , , splitter, display] = split.electrical.components;
install(split);
const first = session.step(10, [{id:'bit1',positive:{componentId:splitter.id,pinId:'B1'},negative:null}]);
assert.deepEqual(first.busVoltages[splitter.id].bus, [0,3.3,0,3.3]);
assert.deepEqual(first.pinVoltages[splitter.id], {B0:0,B1:3.3,B2:0,B3:3.3});
assert.equal(first.sampleBatch.values.bit1.at(-1), 3.3);
assert.equal(first.componentMeasurements[display.id].text, 'ten');
assert.ok(geometry.busConnections(split).widths.size > 3, 'Named connections carry width across disconnected wire routes');
const label = split.electrical.components.filter(component=>component.kind==='labeledNode')[1];
const labelWire = split.electrical.wires.find(wire=>wire.from.componentId===label.id);
assert.equal(geometry.busWireTerminal(split,labelWire.id).componentId,label.id);
const alias = {id:'aliased-bit',positive:{...geometry.busWireTerminal(split,labelWire.id),bit:1},negative:null};
assert.equal(session.step(3,[alias]).sampleBatch.values['aliased-bit'].at(-1),3.3);
split.electrical.components.find(component => component.id === input.id).parameters.value = 5;
session.updateProjection(JSON.parse(adapter.compile(split).canonical), split.id);
const changed = session.step(1,[alias]);
assert.equal(changed.componentMeasurements[display.id].text, 'five');
assert.equal(changed.sampleBatch.values['aliased-bit'].at(-1), 0);

for (const invalid of [
  '<cir><bli x="0 0 -32 0" bw="4"/><bs x="0 0 96 0" bi="5"/></cir>',
  '<cir><bli x="0 0 -32 0" bw="4"/><r x="0 0 96 0"/></cir>',
]) {
  const result = falstad.importText(invalid);
  assert.equal(result.document, null);
  assert.ok(result.diagnostics.some(diagnostic => /bus widths/i.test(diagnostic.message)));
}

const editor = editing.create(editing.empty(), () => {}, {wireSections:true});
const placedInput = editor.addComponent('busInput', 0, 0);
const placedSplitter = editor.addComponent('busSplitter', 500, 0);
const placedResistor = editor.addComponent('resistor', 1000, 0);
const pin = (componentId,pinId) => ({kind:'pin',componentId,pinId});
const bitProbe = (wireId,bit,id=`bit-${bit}`) => ({id,kind:'voltage',busBit:{wireId,bit}});
const channelsFor = circuit => {
  const {channels,unresolved}=geometry.scopeChannels(circuit,adapter.compile(circuit));
  assert.deepEqual(unresolved,[]);
  return signals.descriptors(channels);
};
editor.connect(pin(placedInput,'bus'),pin(placedSplitter,'bus'));
const valid = structuredClone(editor.document);
assert.throws(()=>editor.connect(pin(placedSplitter,'bus'),pin(placedResistor,'a')), /bus widths/i);
assert.deepEqual(editor.document, valid, 'A rejected mixed-width edit leaves the circuit intact');
editor.undo();
assert.equal(editor.document.electrical.wires.length,0);
editor.redo();
assert.deepEqual(editor.document,valid);

const counter = parse(`<cir>
  <ctr2 x="0 0 64 0" bi="4" bo="2" v1="5" v3="5"/>
  <bli x="0 32 -32 32" bw="4" va="3"/>
  <R x="0 0 -32 0" maxv="5"/>
  <R x="0 64 -32 64" maxv="5"/>
  <g x="96 64 128 64"/>
</cir>`);
const counterId = counter.electrical.components[0].id;
const counterWire = counter.electrical.wires.find(wire => wire.from.componentId===counterId&&wire.from.pinId==='Q');
counter.probes.push(bitProbe(counterWire.id,0),bitProbe(counterWire.id,3));
install(counter);
const counterFrame = session.step(10,channelsFor(counter));
assert.deepEqual(counterFrame.busVoltages[counterId], {Q:[5,5,0,0],I:[5,5,0,0]});
assert.ok(counterFrame.sampleBatch.values['bit-0'].every(value=>value===5));
assert.ok(counterFrame.sampleBatch.values['bit-3'].every(value=>value===0));
assert.throws(()=>session.step(1,[{id:'group',positive:{componentId:counterId,pinId:'Q'},negative:null}]),/needs a bit number/);
assert.throws(()=>session.step(1,[{id:'outside',positive:{componentId:counterId,pinId:'Q',bit:4},negative:null}]),/unavailable/);

const arithmetic = parse(`<cir>
  <mux x="0 0 64 0" se="1" im="2"/>
  <bli x="0 0 -32 0" bw="4" va="11"/>
  <bli x="0 32 -32 32" bw="4" va="5"/>
  <g x="64 96 64 128"/>
  <FullAdder x="96 0 160 0" f="2" bi="4" bo="2"/>
  <bli x="96 32 64 32" bw="4" va="7"/>
  <g x="96 64 96 96"/>
</cir>`);
install(arithmetic);
const mux = arithmetic.electrical.components.find(component => component.kind === 'multiplexer');
const adder = arithmetic.electrical.components.find(component => component.kind === 'fullAdder');
const sum = session.step(10);
assert.deepEqual(sum.busVoltages[mux.id].Q, [5,5,0,5]);
assert.deepEqual(sum.busVoltages[adder.id].S, [0,5,0,0]);
assert.equal(sum.pinVoltages[adder.id].carryOut, 5);

const selector = parse(`<cir>
  <mux x="0 0 64 0" f="8" se="2" im="1"/>
  <bli x="0 0 -32 0" bw="4" va="8"/>
  <bli x="32 96 32 128" bw="2" va="3"/>
</cir>`);
install(selector);
const chosen = session.step(10);
const selectorId = selector.electrical.components[0].id;
assert.deepEqual(chosen.busVoltages[selectorId].S, [5,5]);
assert.equal(chosen.pinVoltages[selectorId].Q, 5);

const romCircuit = parse(`<cir>
  <ROM x="0 0 64 0" f="4" bo="2" ab="3" db="8">0: 00 B1</ROM>
  <g x="0 0 -32 0"/>
  <bli x="0 32 -32 32" bw="3" va="1"/>
  <ins x="96 32 128 32" bw="8">0xB1=loaded word</ins>
</cir>`);
install(romCircuit);
const rom = romCircuit.electrical.components.find(component => component.kind === 'rom');
const romDisplay = romCircuit.electrical.components.find(component => component.kind === 'instructionDisplay');
const word = session.step(10);
assert.deepEqual(word.busVoltages[rom.id].A, [5,0,0]);
assert.deepEqual(word.busVoltages[rom.id].D.map(voltage=>voltage+0), [5,0,0,0,5,5,0,5]);
assert.equal(word.componentMeasurements[romDisplay.id].text, 'loaded word');

const wide = parse('<cir><bli x="0 0 -32 0" bw="32" va="2147483649"/></cir>');
install(wide);
const bits = session.step(1).busVoltages[wide.electrical.components[0].id].bus;
assert.deepEqual(bits, [5,...Array(30).fill(0),5], 'Bit 31 is preserved in an unsigned bus word');

const alu = parse(readFileSync(new URL('../engine/upstream/src/com/lushprojects/circuitjs1/public/circuits/alu74181.txt', import.meta.url),'utf8'));
const aluDisplay = alu.electrical.components.find(component => component.kind === 'instructionDisplay');
const aluWire = alu.electrical.wires.find(wire=>wire.from.componentId===aluDisplay.id&&wire.from.pinId==='bus');
alu.probes.push(...Array.from({length:5},(_,bit)=>bitProbe(aluWire.id,bit,`alu-${bit}`)));
const reopenedAlu = document.validate(JSON.parse(JSON.stringify(alu)));
install(reopenedAlu);
const aluFrame = session.step(100,channelsFor(reopenedAlu));
assert.equal(aluFrame.componentMeasurements[aluDisplay.id].text, 'F = A + B');
assert.deepEqual(aluFrame.busVoltages[aluDisplay.id].bus,[5,0,0,5,0]);
assert.deepEqual(Array.from({length:5},(_,bit)=>aluFrame.sampleBatch.values[`alu-${bit}`].at(-1)),[5,0,0,5,0]);

const bitEditor = editing.create(editing.empty(),()=>{},{wireSections:true});
const bus = bitEditor.addComponent('busInput',0,0);
bitEditor.execute({type:'setParameters',componentId:bus,parameters:{bits:32,value:2147483649}});
bitEditor.execute({type:'connect',from:pin(bus,'bus'),to:{kind:'point',point:{x:400,y:0}}});
const wireId = bitEditor.document.electrical.wires[0].id;
bitEditor.transaction('Plot bus bits', draft=>{draft.probes.push(bitProbe(wireId,0),bitProbe(wireId,31));});
const fullWidth = bitEditor.document;
install(fullWidth);
const highBit = session.step(10,channelsFor(fullWidth));
assert.ok(highBit.sampleBatch.values['bit-31'].every(value=>value===5));
bitEditor.execute({type:'setParameters',componentId:bus,parameters:{bits:2,value:1}});
const narrow = bitEditor.document;
const narrowScope = geometry.scopeChannels(narrow,adapter.compile(narrow));
assert.deepEqual(narrow.probes,fullWidth.probes,'The unavailable bit is kept in the saved circuit');
assert.deepEqual(narrowScope.unresolved,['bit-31']);
assert.deepEqual(narrowScope.channels.map(({id})=>id),['bit-0']);
install(document.validate(JSON.parse(JSON.stringify(narrow))));
assert.equal(session.step(3,signals.descriptors(narrowScope.channels)).sampleBatch.values['bit-0'].at(-1),5);
bitEditor.undo();
assert.deepEqual(channelsFor(bitEditor.document),channelsFor(fullWidth));
bitEditor.execute({type:'remove',selection:[{kind:'wire',id:wireId}]});
assert.deepEqual(geometry.scopeChannels(bitEditor.document).unresolved,['bit-0','bit-31']);
bitEditor.undo();

const fragment = editing.copySelection(bitEditor.document,new Set([geometry.token('component',bus),geometry.token('wire',wireId)]));
const destination = editing.empty();
editing.pasteSelection(destination,fragment);
assert.notEqual(destination.probes[0].busBit.wireId,wireId);
assert.equal(destination.probes[0].busBit.wireId,destination.electrical.wires[0].id);
assert.equal(channelsFor(destination).length,2);
console.log('Falstad buses passed: grouped measurements, direct bus-bit scopes, counter/ALU order, 32-bit traces, save/reopen, width changes, undo and clipboard.');
