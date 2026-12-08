import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {adapter, catalog, document, editing, falstad, geometry} from '../packages/circuit-core/index.mjs';
import {createEngine} from './engine_node_runtime.mjs';

const examples = new URL('../engine/upstream/src/com/lushprojects/circuitjs1/public/circuits/', import.meta.url);
const session = adapter.createSession(createEngine());

function parse(text) {
  const {document, diagnostics} = falstad.importText(text);
  assert.ok(document, JSON.stringify(diagnostics));
  return document;
}

function install(document) {
  const canonical = adapter.compile(document).canonical;
  const model = editing.create(JSON.parse(JSON.stringify(document)), () => {}, {wireSections:true});
  model.replace(model.document);
  assert.equal(adapter.compile(model.document).canonical, canonical);
  session.installProjection(JSON.parse(canonical), document.id);
  return model;
}

function pin(instance, label) {
  const index = instance.parameters.ports.findIndex(port => port.label === label);
  assert.ok(index >= 0, `Missing ${label} terminal`);
  return `p${index}`;
}

const adder = parse(readFileSync(new URL('adder4-sc.txt', examples), 'utf8'));
const part = adder.electrical.components.find(c => c.kind === 'subcircuit');
assert.equal(part.parameters.circuit.electrical.components.filter(c => c.kind === 'subcircuit').length, 4);
const editor = install(adder);
const initial = session.step(30).pinVoltages[part.id];
const nibble = (voltages, prefix) => [0,1,2,3].reduce((value, i) => value + (voltages[pin(part, prefix + i)] > 2.5 ? 2**i : 0), 0);
assert.equal(nibble(initial, 'out'), nibble(initial, 'A') + nibble(initial, 'B'));

// Changing one nested gate must survive save and reopen without editing its siblings.
editor.transaction('Edit nested gate', draft => {
  const instance = draft.electrical.components.find(c => c.id === part.id);
  const children = instance.parameters.circuit.electrical.components.filter(c => c.kind === 'subcircuit');
  const gate = children[0].parameters.circuit.electrical.components.find(c => c.kind === 'xorGate');
  gate.parameters.highVoltage = 4;
  for (const sibling of children.slice(1)) {
    assert.equal(sibling.parameters.circuit.electrical.components.find(c => c.kind === 'xorGate').parameters.highVoltage, 5);
  }
});
assert.notEqual(adapter.compile(editor.document).canonical, adapter.compile(adder).canonical);
install(editor.document);
editor.undo();
assert.equal(adapter.compile(editor.document).canonical, adapter.compile(adder).canonical);

// Compact and explicit bus terminals preserve bit order through another instance.
for (const compact of [true, false]) {
  const bus = parse(`<cir>
    <ccm nm="inner" sx="2" sy="2" bcs="${Number(compact)}">
      <ext nm="DATA" nd="1" ps="0" sd="2" bw="2"/>
      ${compact ? '' : '<ext nm="DATA" nd="5" ps="0" sd="2" bw="2" bz="1"/>'}
      <ext nm="Y" nd="3" ps="0" sd="3"/>
      <I nn="${compact ? 2 : 5} 3"/>
    </ccm>
    <ccm nm="outer" sx="2" sy="2" bcs="1">
      <ext nm="DATA" nd="11" ps="0" sd="2" bw="2"/>
      <ext nm="Y" nd="13" ps="0" sd="3"/>
      <cc x="0 0 64 0" nn="11 12 13" mo="inner"/>
    </ccm>
    <bli x="0 0 -32 0" bw="2" va="2"/>
    <cc x="0 0 64 0" mo="outer"/>
  </cir>`);
  const input = bus.electrical.components.find(c => c.kind === 'busInput');
  const instance = bus.electrical.components.find(c => c.kind === 'subcircuit');
  const output = pin(instance, 'Y');
  bus.probes.push({id:'result',kind:'voltage',label:'Y',reference:'ground',positive:{kind:'pin',componentId:instance.id,pinId:output}});
  const {channels, unresolved} = geometry.scopeChannels(bus);
  assert.deepEqual(unresolved, []);
  const descriptors = channels.map(({id,positive,negative}) => ({id,positive,negative}));
  install(bus);
  const low = session.step(12, descriptors);
  assert.deepEqual(low.busVoltages[instance.id][pin(instance, 'DATA')], [0,5]);
  assert.equal(low.pinVoltages[instance.id][output], 0);
  input.parameters.value = 1;
  install(bus);
  const high = session.step(12, descriptors);
  assert.deepEqual(high.busVoltages[instance.id][pin(instance, 'DATA')], [5,0]);
  assert.equal(high.sampleBatch.values.result.at(-1), 5);
}

const td4 = parse(readFileSync(new URL('td4-ctr.txt', examples), 'utf8'));
const registers = td4.electrical.components.filter(c => c.kind === 'loadCounter');
const word = bits => bits.reduce((value, voltage, bit) => value + (voltage > 2.5 ? 2**bit : 0), 0);
install(td4);
const first = session.step(20);
assert.deepEqual(registers.map(({id}) => word(first.busVoltages[id].Q)), [0,0,0,0]);
const next = session.step(200);
assert.deepEqual(registers.map(({id}) => word(next.busVoltages[id].Q)), [0,1,0,1]);

const recursive = falstad.importText(`<cir>
  <ccm nm="loop" sx="2" sy="2"><ext nm="X" nd="1" ps="0" sd="2"/>
    <cc x="0 0 64 0" mo="loop" nn="1"/>
  </ccm><cc x="0 0 64 0" mo="loop"/>
</cir>`);
assert.equal(recursive.document, null);
assert.match(recursive.diagnostics[0].message, /Recursive/);

const logicVoltage = parse(`<cir>
  <ccm nm="inv" sx="2" sy="2">
    <ext nm="A" nd="1" ps="0" sd="2"/><ext nm="Y" nd="2" ps="0" sd="3"/>
    <I nn="1 2"/>
  </ccm>
  <ccm nm="nested inv" sx="2" sy="2">
    <ext nm="A" nd="1" ps="0" sd="2"/><ext nm="Y" nd="2" ps="0" sd="3"/>
    <cc nn="1 2" mo="inv" hv="2.7"/>
  </ccm>
  <g x="0 0 0 32"/><g x="0 256 0 288"/>
  <cc x="0 0 64 0" mo="nested inv" hv="3.3"/>
  <cc x="0 256 64 256" mo="nested inv"/>
</cir>`);
const voltageEditor=install(logicVoltage);
const [firstStage,secondStage]=voltageEditor.document.electrical.components.filter(c=>c.kind==='subcircuit');
assert.equal(firstStage.parameters.highVoltage,3.3);
assert.equal(secondStage.parameters.circuit.electrical.components.find(c=>c.kind==='subcircuit').parameters.highVoltage,2.7);
let effective=session.step(40).pinVoltages;
assert.deepEqual([effective[firstStage.id].p1,effective[secondStage.id].p1],[3.3,2.7]);
voltageEditor.execute({type:'setSubcircuitLogicVoltage',componentId:firstStage.id});
install(voltageEditor.document);
effective=session.step(40).pinVoltages;
assert.deepEqual([effective[firstStage.id].p1,effective[secondStage.id].p1],[2.7,2.7]);
voltageEditor.undo();
assert.equal(voltageEditor.document.electrical.components.find(c=>c.id===firstStage.id).parameters.highVoltage,3.3);

const definitionOnlyXml=`<cir><ccm nm="Part A"><ext nm="A" nd="1"/><r nn="1 0" r="1000"/></ccm><ccm nm="Part B"><ext nm="B" nd="1"/><cc nn="1" mo="Part A"/></ccm><unsupported/></cir>`;
const xmlLibrary=falstad.importText(definitionOnlyXml,{definitionsOnly:true});
assert.ok(xmlLibrary.document,JSON.stringify(xmlLibrary.diagnostics));
assert.deepEqual(xmlLibrary.document.electrical.components,[]);
assert.deepEqual(xmlLibrary.document.subcircuitModels.map(model=>model.parameters.circuit.title),['Part A','Part B']);
assert.notEqual(xmlLibrary.document.subcircuitModels[0].id,xmlLibrary.document.subcircuitModels[1].id);
document.validate(JSON.parse(JSON.stringify(xmlLibrary.document)));
assert.equal(falstad.importText(definitionOnlyXml).document,null);

const legacyDefinition=String.raw`. Divider 1 2 2 2 IN 1 0 2 OUT 2 0 3 ResistorElm\s1\s2\rResistorElm\s2\s0 0\\s1000\s0\\s1000`;
const legacyLibrary=falstad.importText(legacyDefinition,{definitionsOnly:true});
assert.ok(legacyLibrary.document,JSON.stringify(legacyLibrary.diagnostics));
assert.equal(legacyLibrary.document.subcircuitModels[0].parameters.circuit.title,'Divider');
assert.equal(legacyLibrary.document.subcircuitModels[0].parameters.showName,true);
for(const legacyInstance of ['410 0 0 96 0 1 Divider',String.raw`410 0 0 96 0 1 Divider 0\s2000 0\s1000`,'410 0 0 96 0 0 Divider 0_2000 0_1000']){
  const legacy=parse(`${legacyDefinition}\nR 0 0 0 -32 0 0 40 5 0 0 .5\n${legacyInstance}`);
  const instance=legacy.electrical.components.find(c=>c.kind==='subcircuit');
  const expected=legacyInstance.endsWith('Divider')?2.5:5/3;
  install(legacy);
  assert.ok(Math.abs(session.step(30).pinVoltages[instance.id].p1-expected)<1e-12);
}
const legacyRecursive=String.raw`. Loop 0 2 2 1 A 1 0 2 CustomCompositeElm\s1 1\\sLoop`;
const loopLibrary=falstad.importText(legacyRecursive,{definitionsOnly:true});
assert.equal(loopLibrary.document,null);
assert.match(loopLibrary.diagnostics[0].message,/Recursive/);

execFileSync(process.execPath,[new URL('./generate_falstad_presets.mjs',import.meta.url).pathname,'--check']);
for(const [name,title,ports] of [
  ['~LM317-v2','LM317',['adj','in','out']],['~TL431','TL431',['A','C','ref']],
]){
  const fromXml=parse(`<cir><cc x="0 0 96 0" mo="${name}"/></cir>`);
  const fromText=parse(`410 0 0 96 0 1 ${name}`);
  const preset=falstad.builtinSubcircuit(name);
  assert.equal(preset.circuit.title,title);
  assert.deepEqual(preset.ports.map(port=>port.label),ports);
  for(const imported of [fromXml,fromText])assert.deepEqual(imported.electrical.components[0].parameters,preset);
  const regulator=editing.create(editing.empty());
  const id=regulator.execute({type:'addComponent',kind:'subcircuit',x:0,y:0,rotation:0,subcircuit:preset});
  const ground=regulator.addComponent('ground',0,1000);
  const supply=regulator.addComponent('voltageRail',0,500);
  const variable=(componentId,parameters)=>regulator.execute({type:'setParameters',componentId,parameters});
  const link=(a,p,b,q)=>regulator.connect({kind:'pin',componentId:a,pinId:p},{kind:'pin',componentId:b,pinId:q});
  const resistor=(y,resistance)=>{
    const id=regulator.addComponent('resistor',700,y);
    variable(id,{resistance});
    return id;
  };
  const port=label=>`p${ports.indexOf(label)}`;
  const load=resistor(1400,1000);
  const output=port(title==='LM317'?'out':'C');
  if(title==='LM317'){
    const top=resistor(500,240),bottom=resistor(900,720);
    link(supply,'p',id,port('in'));link(id,output,top,'a');link(top,'b',id,port('adj'));
    link(id,port('adj'),bottom,'a');link(bottom,'b',ground,'g');
  }else{
    const pullup=resistor(500,220);
    link(supply,'p',pullup,'a');link(pullup,'b',id,output);
    link(id,output,id,port('ref'));link(id,port('A'),ground,'g');
  }
  link(id,output,load,'a');link(load,'b',ground,'g');
  for(const [voltage,resistance] of title==='LM317'?[[9,1000],[12,220]]:[[5,1000],[8,470]]){
    variable(supply,{waveform:{kind:'dc',voltage}});
    variable(load,{resistance});
    install(regulator.document);
    const voltages=session.step(2000).pinVoltages[id];
    const actual=voltages[output];
    const reference=title==='LM317'?actual-voltages[port('adj')]:actual;
    const expected=title==='LM317'?1.25:2.5;
    assert.ok(Math.abs(reference-expected)<.1,`${title}, ${voltage} V, ${resistance} Ω: reference ${reference} V`);
    if(title==='LM317')assert.ok(actual>4.8&&actual<5.4,`LM317 output ${actual} V`);
  }
}

// The same command used by the menu places a configurable, independent instance.
const blank = catalog.createSubcircuitParameters('Pass-through',['A','B'],['Y']);
assert.throws(() => catalog.createSubcircuitParameters('Duplicate',['X'],['X']), /unique terminal names/);
const sheet = editing.create(editing.empty(), () => {}, {wireSections:true});
const placed = sheet.execute({type:'addComponent',kind:'subcircuit',x:500,y:0,rotation:90,subcircuit:blank});
const draft = sheet.document.electrical.components.find(c => c.id===placed);
assert.deepEqual(Object.keys(catalog.componentPins(draft)), ['p0','p1','p2']);
assert.deepEqual(geometry.pin(sheet.document,{kind:'pin',componentId:placed,pinId:'p0'}),{x:500,y:-200});
assert.deepEqual(geometry.pin(sheet.document,{kind:'pin',componentId:placed,pinId:'p1'}),{x:400,y:-200});
assert.equal(geometry.hit(sheet.document,{x:425,y:120}).id,placed);
const interior = editing.create(draft.parameters.circuit);
const terminal = index => ({kind:'pin',componentId:draft.parameters.ports[index].terminal,pinId:'in'});
interior.connect(terminal(0),terminal(2));
sheet.execute({type:'setParameters',componentId:placed,parameters:{circuit:interior.document}});
const template = sheet.document.electrical.components.find(c => c.id===placed).parameters;
const reused = sheet.execute({type:'addComponent',kind:'subcircuit',x:1000,y:0,rotation:0,subcircuit:template});
assert.notEqual(sheet.document.electrical.components.find(c=>c.id===reused).parameters.circuit,template.circuit);
assert.equal(blank.circuit.electrical.wires.length,0);
const rail = sheet.addComponent('voltageRail',0,500);
sheet.connect({kind:'pin',componentId:rail,pinId:'p'},{kind:'pin',componentId:placed,pinId:'p0'});
install(sheet.document);
const measured = session.step(10).pinVoltages;
assert.equal(measured[placed].p2,5);
assert.equal(measured[reused].p2,0,'Unconnected copies must not share scoped internal nets');

// Definitions can be saved before placing a linked instance. The parent stores
// the circuit once, while the worker solves each placed instance separately.
const sharing = editing.create(editing.empty());
const params = catalog.createSubcircuitParameters('Signal stage',['A'],['Y']);
const stage = editing.create(params.circuit);
const port = i => ({kind:'pin',componentId:params.ports[i].terminal,pinId:'in'});
stage.connect(port(0),port(1));
const modelId = sharing.execute({type:'defineSubcircuit',parameters:{...params,circuit:stage.document}});
assert.equal(sharing.document.electrical.components.length,0);
const savedModelOnly = document.validate(JSON.parse(JSON.stringify(sharing.document)));
assert.equal(savedModelOnly.subcircuitModels[0].id,modelId);
const linked = document.subcircuitLink(savedModelOnly.subcircuitModels[0]);
const place = x => sharing.execute({type:'addComponent',kind:'subcircuit',x,y:0,rotation:0,subcircuit:linked});
const high = place(500), low = place(1000);
const reference = (componentId,pinId) => ({kind:'pin',componentId,pinId});
const highRail = sharing.addComponent('voltageRail',0,500);
const ground = sharing.addComponent('ground',500,500);
sharing.connect(reference(highRail,'p'),reference(high,'p0'));
sharing.connect(reference(ground,'g'),reference(low,'p0'));
assert.ok(sharing.document.electrical.components.filter(c=>c.kind==='subcircuit').every(c=>!Object.hasOwn(c.parameters,'circuit')));
install(sharing.document);
let frame = session.step(10);
assert.deepEqual([frame.pinVoltages[high].p1,frame.pinVoltages[low].p1],[5,0]);

const inversion = editing.create(catalog.createSubcircuitParameters('Inverting stage',['A'],['Y']).circuit);
const inverter = inversion.addComponent('inverter',300,300);
inversion.connect(port(0),reference(inverter,'input'));
inversion.connect(reference(inverter,'out'),port(1));
sharing.execute({type:'editSubcircuitModel',modelId,circuit:inversion.document});
assert.equal(sharing.document.electrical.components.find(c=>c.id===high).parameters.name,'Inverting stage');
install(sharing.document);
frame = session.step(30);
assert.deepEqual([frame.pinVoltages[high].p1,frame.pinVoltages[low].p1],[0,5]);
sharing.execute({type:'setSubcircuitLogicVoltage',componentId:low,highVoltage:3.3});
install(sharing.document);
assert.equal(session.step(30).pinVoltages[low].p1,3.3);
assert.equal(sharing.document.subcircuitModels[0].parameters.circuit.electrical.components.find(c=>c.kind==='inverter').parameters.highVoltage,5);
sharing.undo();
sharing.undo();
assert.equal(sharing.document.subcircuitModels[0].parameters.circuit.title,'Signal stage');
sharing.redo();

const fragment = editing.copySelection(sharing.document,new Set([geometry.token('component',high)]));
const anotherSheet = editing.empty();
editing.pasteSelection(anotherSheet,JSON.parse(JSON.stringify(fragment)));
document.validate(anotherSheet);
assert.equal(anotherSheet.subcircuitModels[0].id,modelId);
assert.equal(anotherSheet.electrical.components[0].parameters.modelId,modelId);
sharing.execute({type:'editSubcircuitInstance',componentId:high,circuit:stage.document});
assert.ok(sharing.document.electrical.components.find(c=>c.id===high).parameters.circuit);
assert.equal(sharing.document.electrical.components.find(c=>c.id===low).parameters.modelId,modelId);
install(sharing.document);
frame = session.step(30);
assert.deepEqual([frame.pinVoltages[high].p1,frame.pinVoltages[low].p1],[5,5]);
const beforeRejectedEdit = sharing.document;
assert.throws(() => sharing.execute({type:'editSubcircuitModel',modelId,circuit:editing.empty()}), /still connected on the parent sheet/);
assert.deepEqual(sharing.document,beforeRejectedEdit);

// Create from just component selections. Preserve implicit junction paths and
// leave unrelated branches on the original circuit.
const sourceSheet = editing.create(editing.empty());
const inputLabel = sourceSheet.addComponent('labeledNode',0,100,180);
const outputLabel = sourceSheet.addComponent('labeledNode',1200,500,90);
const internalLabel = sourceSheet.addComponent('labeledNode',700,800);
const stageInverter = sourceSheet.addComponent('inverter',700,0);
const unrelated = sourceSheet.addComponent('resistor',1500,900);
for(const [name,componentId,internal] of [['Input',inputLabel,false],['Output',outputLabel,false],['Feedback',internalLabel,true]]){
  sourceSheet.execute({type:'setParameters',componentId,parameters:{name,internal}});
}
sourceSheet.transaction('Wire through junction', draft=>{
  draft.electrical.junctions.push({id:'middle'});
  draft.layout.junctions.middle={x:400,y:100};
});
const middle={kind:'junction',junctionId:'middle'};
sourceSheet.connect(reference(inputLabel,'in'),middle);
sourceSheet.connect(middle,reference(stageInverter,'input'));
sourceSheet.connect(middle,reference(unrelated,'a'));
sourceSheet.connect(reference(stageInverter,'out'),reference(outputLabel,'in'));
sourceSheet.connect(reference(stageInverter,'out'),reference(internalLabel,'in'));
const beforeExtraction=sourceSheet.document;
const appearanceOnly=structuredClone(beforeExtraction);
appearanceOnly.electrical.components.find(c=>c.id===internalLabel).parameters.internal=false;
assert.equal(adapter.compile(appearanceOnly).canonical,adapter.compile(beforeExtraction).canonical);
const extractedId=sourceSheet.execute({type:'createSubcircuitFromSelection',name:'Selected inverter',
  selection:[inputLabel,outputLabel,internalLabel,stageInverter].map(id=>({kind:'component',id}))});
const afterExtraction=sourceSheet.document;
assert.deepEqual(afterExtraction.electrical,beforeExtraction.electrical);
assert.deepEqual(afterExtraction.layout,beforeExtraction.layout);
const extracted=afterExtraction.subcircuitModels.find(model=>model.id===extractedId);
assert.deepEqual(extracted.parameters.ports.map(({label,side})=>[label,side]),[['Output',1],['Input',2]]);
assert.equal(extracted.parameters.circuit.electrical.wires.length,4);
assert.ok(!extracted.parameters.circuit.electrical.components.some(c=>c.id===unrelated));
assert.ok(extracted.parameters.circuit.electrical.components.find(c=>c.id===internalLabel).parameters.internal);
const standalone=editing.create(editing.empty());
standalone.execute({type:'defineSubcircuit',parameters:extracted.parameters});
const extractedPart=standalone.execute({type:'addComponent',kind:'subcircuit',x:500,y:0,rotation:0,
  subcircuit:document.subcircuitLink(standalone.document.subcircuitModels[0])});
const extractedGround=standalone.addComponent('ground',0,500);
standalone.connect(reference(extractedGround,'g'),reference(extractedPart,'p1'));
install(standalone.document);
assert.equal(session.step(20).pinVoltages[extractedPart].p0,5);
sourceSheet.undo();
assert.deepEqual(sourceSheet.document,beforeExtraction);
assert.throws(()=>sourceSheet.execute({type:'createSubcircuitFromSelection',name:'Invalid',selection:[{kind:'component',id:unrelated}]}),/Use labeled nodes/);
assert.deepEqual(sourceSheet.document,beforeExtraction);

const busSheet=editing.create(parse(`<cir>
  <bli x="0 0 -32 0" bw="2" va="2"/>
  <ln x="0 0 0 -32" te="DATA"/>
  <ln x="0 0 0 32" f="1" te="Hidden"/>
</cir>`));
busSheet.execute({type:'createSubcircuitFromSelection',name:'Bus source',selection:[]});
const busModel=busSheet.document.subcircuitModels[0];
assert.deepEqual(busModel.parameters.ports.map(({label,width})=>[label,width]),[['DATA',2]]);
assert.equal(busModel.parameters.circuit.electrical.components.find(c=>c.parameters.name==='Hidden').parameters.internal,true);
const busPart=busSheet.execute({type:'addComponent',kind:'subcircuit',x:1500,y:0,rotation:0,
  subcircuit:document.subcircuitLink(busModel)});
install(busSheet.document);
assert.deepEqual(session.step(20).busVoltages[busPart].p0,[0,5]);

// Extraction carries a referenced model into the new definition's own library.
const nestedSheet=editing.create(sharing.document);
const exposed=nestedSheet.addComponent('labeledNode',1500,500);
nestedSheet.execute({type:'setParameters',componentId:exposed,parameters:{name:'Nested output'}});
nestedSheet.connect(reference(low,'p1'),reference(exposed,'in'));
const containerId=nestedSheet.execute({type:'createSubcircuitFromSelection',name:'Nested selection',
  selection:[low,exposed].map(id=>({kind:'component',id}))});
const container=nestedSheet.document.subcircuitModels.find(model=>model.id===containerId);
assert.equal(container.parameters.circuit.subcircuitModels[0].id,modelId);
assert.equal(container.parameters.circuit.electrical.components.find(c=>c.id===low).parameters.modelId,modelId);
document.validate(JSON.parse(JSON.stringify(nestedSheet.document)));
console.log('Subcircuit extraction, placement, shared edits and forks, clipboard, save/reopen, bus bit order, TD4 counter, and recursion checks passed.');
