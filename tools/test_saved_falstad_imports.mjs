import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import core from '../packages/circuit-core/index.mjs';
import {createEngine} from './engine_node_runtime.mjs';

const fixtures = new URL('./fixtures/falstad-import/', import.meta.url);
const upstream = new URL('../engine/upstream/src/com/lushprojects/circuitjs1/public/circuits/', import.meta.url);
const editingOptions = {wireSections:true,componentReferences:false};
const {adapter,editing,falstad,geometry,signals} = core;
const session = adapter.createSession(createEngine());

function sample(document) {
  const {channels,unresolved} = geometry.scopeChannels(document, adapter.compile(document));
  assert.deepEqual(unresolved, []);
  session.loadDocument(document);
  return session.step(1000, signals.descriptors(channels));
}

function roundTrip(name, directory = fixtures) {
  const {document,diagnostics} = falstad.importText(readFileSync(new URL(name,directory),'utf8'));
  assert.ok(document, `${name}: ${JSON.stringify(diagnostics)}`);
  const editor = editing.create(document, () => {}, editingOptions);
  const saved = JSON.parse(JSON.stringify(editor.document));
  const reopened = editing.create(saved, () => {}, editingOptions).document;
  assert.equal(adapter.compile(reopened).canonical, adapter.compile(document).canonical, name);
  assert.deepEqual(reopened.layout.scopes,saved.layout.scopes,name);
  assert.deepEqual(reopened.layout.propertySliders,saved.layout.propertySliders,name);
  assert.deepEqual(reopened.layout.wires,saved.layout.wires,name);
  assert.deepEqual(reopened.probes,saved.probes,name);
  assert.deepEqual(reopened.simulation,saved.simulation,name);
  const frame = sample(reopened);
  assert.deepEqual(frame.sampleBatch,sample(editor.document).sampleBatch,name);
  return {reopened,frame,diagnostics};
}

const legacy = roundTrip('legacy-rc-controls.txt');
assert.deepEqual(legacy.reopened.simulation,{timeStep:5e-6,minTimeStep:5e-8});
assert.ok(legacy.diagnostics.some(({code,line})=>code==='RESET_STATE'&&line===4));
assert.ok(Object.values(legacy.reopened.layout.wires).some(wire=>wire.showCurrent&&wire.showVoltage));
assert.deepEqual(legacy.reopened.layout.propertySliders.map(({label,field,step})=>[label,field,step]),[
  ['Bias resistance','resistance',100],['Source voltage','waveform.voltage',.5],
]);
const [capVoltage,capCurrent,returnCurrent] = legacy.reopened.probes.map(({id})=>legacy.frame.sampleBatch.values[id]);
assert.ok(capVoltage[0] < .03 && capVoltage.at(-1)>4.95 && capVoltage.at(-1)<5);
assert.ok(capCurrent[0]>.0049 && capCurrent.at(-1)<.00005);
assert.ok(capCurrent.every((value,index)=>Math.abs(value-returnCurrent[index])<1e-12));

const xml = roundTrip('xml-divider-controls.xml');
assert.deepEqual(xml.diagnostics, []);
assert.equal(xml.reopened.layout.drawings[0].text, 'Input & "load" <2 V · Δ Ω');
assert.ok(Object.values(xml.reopened.layout.wires).some(wire=>wire.showVoltage));
assert.equal(xml.reopened.layout.propertySliders.find(({logarithmic})=>logarithmic).label,'Load & gain');
assert.deepEqual(xml.reopened.layout.propertySliders.map(({field})=>field),[
  'waveform.amplitude','waveform.offset','waveform.phase','resistance',
]);
const phase = xml.reopened.layout.propertySliders.find(({field})=>field==='waveform.phase');
assert.deepEqual([phase.label,phase.min,phase.max,phase.step],['Phase <90°',-Math.PI/2,Math.PI/2,Math.PI/12]);
const pane = Object.values(xml.reopened.layout.scopes.panes)[0];
const [voltage,current] = xml.reopened.probes;
assert.deepEqual(pane.trigger,{mode:'auto',edge:'falling',level:.5,source:voltage.id});
assert.equal(pane.display.divisions,10);
assert.equal(voltage.label,'Divider & load · Resistor voltage');
assert.equal(voltage.scale,.5);
assert.equal(voltage.offset,-.505);
const {times,values} = xml.frame.sampleBatch;
for (const index of [0,80,250,750,999]) {
  const expected = .5+Math.sin(2*Math.PI*100*times[index]+Math.PI/6);
  assert.ok(Math.abs(values[voltage.id][index]-expected)<1e-9);
  assert.ok(Math.abs(values[current.id][index]-expected/1000)<1e-12);
}
const adjusted = structuredClone(xml.reopened);
adjusted.electrical.components.find(({id})=>id===phase.componentId).parameters.waveform.phase = phase.max;
assert.ok(Math.abs(sample(adjusted).sampleBatch.values[voltage.id][0]-1.5)<1e-10);

const fullDuty = roundTrip('xml-full-duty-rail.xml');
const [inputRail] = fullDuty.reopened.electrical.components;
assert.deepEqual(inputRail.parameters.waveform,{
  kind:'square',frequency:700000,amplitude:1.65,offset:1.65,phase:0,dutyCycle:1,
});
assert.ok(fullDuty.diagnostics.every(({severity,code})=>severity==='warning'&&code==='RESET_STATE'));
assert.equal(fullDuty.reopened.probes.length,3);
const [inputTrace] = fullDuty.reopened.probes;
assert.ok(fullDuty.frame.sampleBatch.values[inputTrace.id].every(value=>Math.abs(value-3.3)<1e-12));

const pnpOpamp = roundTrip('xml-pnp-opamp.xml');
assert.equal(pnpOpamp.reopened.electrical.components.filter(({kind})=>kind==='pnp').length,2);
assert.deepEqual(pnpOpamp.diagnostics.map(({severity,line,code})=>[severity,line,code]),
  [5,17,27,36,37,41].map(line=>['warning',line,'RESET_STATE']));
assert.deepEqual(pnpOpamp.reopened.probes.map(({kind})=>kind),['voltage','current','voltage']);
const squareInput=pnpOpamp.frame.sampleBatch.values[pnpOpamp.reopened.probes[2].id];
assert.deepEqual(new Set(squareInput),new Set([-1,1]));
const transistorXml=readFileSync(new URL('xml-pnp-opamp.xml',fixtures),'utf8');
const lowercase=falstad.importText(transistorXml.replaceAll('vBE=','vbe=').replaceAll('vBC=','vbc='));
assert.deepEqual(lowercase.diagnostics,pnpOpamp.diagnostics);
assert.equal(adapter.compile(lowercase.document).canonical,adapter.compile(pnpOpamp.reopened).canonical);

roundTrip('voltdivide.txt',upstream);
const varicap = roundTrip('cs-varicap.txt',upstream);
assert.equal(varicap.reopened.layout.propertySliders[0].label,'Capacitance');
assert.equal(varicap.reopened.probes.length,2);
for (const name of ['shared-slider.xml','shared-slider.txt']) {
  const {reopened,diagnostics} = roundTrip(name);
  assert.deepEqual(diagnostics,[]);
  const [control] = reopened.layout.propertySliders;
  assert.equal(reopened.layout.propertySliders.length,1);
  assert.equal(control.label,'Bias and load');
  assert.equal(control.linked.step,100);
  assert.deepEqual(control.linked.targets.map(({field,min,max,step,logarithmic})=>[field,min,max,step,Boolean(logarithmic)]),[
    ['resistance',2200,200,100,false],['waveform.voltage',10,1000,100,true],
  ]);
  const editor = editing.create(reopened);
  editor.execute({type:'remove',selection:[{kind:'component',id:control.linked.targets[0].componentId}]});
  assert.equal(editor.document.layout.propertySliders[0].linked.targets.length,1);
  editor.undo();
  assert.deepEqual(editor.document.layout.propertySliders[0],control);
}

const orphaned = falstad.importText(readFileSync(new URL('shared-slider.xml',fixtures),'utf8').replace('ss="0" log="1"','ss="1" log="1"'));
assert.ok(orphaned.document);
assert.equal(orphaned.document.layout.propertySliders[0].linked.targets.length,1);
assert.ok(orphaned.diagnostics.some(({message})=>/missing or unsupported control/.test(message)));
console.log('Saved Falstad circuits passed topology, scope, slider, settings, and waveform round trips.');
