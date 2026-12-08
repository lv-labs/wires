import assert from 'node:assert/strict';
import {adapter, document, editing, geometry, signals} from '../packages/circuit-core/index.mjs';
import {createEngine} from './engine_node_runtime.mjs';
import {inspectionFixture} from './subcircuit_inspection_fixtures.mjs';

const pin = (componentId, pinId) => ({kind:'pin',componentId,pinId});
const engine = adapter.createSession(createEngine());
for (const kind of ['analog','digital']) {
  const {root,modelId,high,low,nested,device,outputPin,wire} = inspectionFixture(kind);
  const initial = adapter.compile(root.document);
  engine.installProjection(JSON.parse(initial.canonical), root.document.id);
  const first = engine.step(30, signals.descriptors(geometry.scopeChannels(root.document).channels));
  const outer = geometry.subcircuitSheet(root.document, [high]);
  const inner = geometry.subcircuitSheet(root.document, [high,nested]);
  const hierarchy = (path,target,sheet=inner) => ({path,sheetId:sheet.document.id,target});
  const probes = [
    {id:'high',kind:'voltage',hierarchy:hierarchy([high,nested],pin(device,outputPin))},
    {id:'low',kind:'voltage',hierarchy:hierarchy([low,nested],{kind:'wire',wireId:wire})},
    {id:'port',kind:'voltage',hierarchy:hierarchy([high],pin(nested,'p1'),outer)},
    {id:'child-port',kind:'voltage',hierarchy:hierarchy([high,nested],pin('port-2','in'))},
  ];
  if (kind === 'analog') probes.push({id:'current',kind:'current',hierarchy:hierarchy([high,nested],pin(device,outputPin))});
  root.transaction('Plot internal signals', draft => draft.probes.push(...probes));
  const saved = document.validate(JSON.parse(JSON.stringify(root.document)));
  const compiled = adapter.compile(saved);
  assert.equal(compiled.canonical, initial.canonical, 'Saving internal probes must not update the solver');
  const {channels,unresolved} = geometry.scopeChannels(saved, compiled);
  assert.deepEqual(unresolved, []);
  const second = engine.step(15, signals.descriptors(channels));
  const reading = id => second.sampleBatch.values[id].at(-1);
  const [expectedHigh,expectedLow] = kind === 'digital' ? [0,5] : [3,1];
  for (const [id, expected] of [['high',expectedHigh],['low',expectedLow],['port',expectedHigh],['child-port',expectedHigh]]) {
    assert.ok(Math.abs(reading(id)-expected)<1e-9, `${kind} ${id}: ${reading(id)} instead of ${expected}`);
  }
  assert.ok(second.time > first.time);
  const one = geometry.subcircuitSheet(saved, [high,nested]);
  const two = geometry.subcircuitSheet(saved, [low,nested]);
  assert.notEqual(one.componentId(device),two.componentId(device));
  assert.equal(one.document,two.document, 'Both live views refer to the same saved model');
  assert.equal(second.pinVoltages[one.componentId(device)][outputPin],reading('high'));
  if (kind === 'analog') {
    assert.ok(Math.abs(reading('current')-.003)<1e-12);
    assert.equal(second.pinCurrents[one.componentId(device)][outputPin],reading('current'));
  }

  // Removing a device in a shared nested model leaves explicit unresolved
  // parent traces, without breaking the other instance or unrelated traces.
  const child = editing.create(one.document);
  child.execute({type:'remove',selection:[{kind:'component',id:device}]});
  const outerEditor = editing.create(outer.document);
  outerEditor.execute({type:'editSubcircuitInstance',componentId:nested,circuit:child.document});
  root.execute({type:'editSubcircuitModel',modelId,circuit:outerEditor.document});
  const changed = geometry.scopeChannels(root.document, adapter.compile(root.document));
  assert.ok(changed.unresolved.includes('high'));
  assert.ok(changed.channels.some(({id})=>id==='parent'));
  if (kind === 'analog') assert.ok(changed.unresolved.includes('current'));
  root.undo();
  assert.deepEqual(geometry.scopeChannels(root.document).unresolved, []);
  const replaced = editing.create({...inner.document,id:'different-sheet'});
  outerEditor.execute({type:'editSubcircuitInstance',componentId:nested,circuit:replaced.document});
  root.execute({type:'editSubcircuitModel',modelId,circuit:outerEditor.document});
  assert.ok(geometry.scopeChannels(root.document).unresolved.includes('high'), 'A replacement sheet cannot claim the previous sheet’s targets');
  root.undo();
  root.execute({type:'remove',selection:[{kind:'component',id:high}]});
  assert.ok(geometry.scopeChannels(root.document).unresolved.includes('high'));
  assert.ok(geometry.scopeChannels(root.document).channels.some(({id})=>id==='low'));
  root.execute({type:'remove',selection:[{kind:'probe',id:'high'}]});
  assert.ok(!root.document.probes.some(({id})=>id==='high'));
}
console.log('Live inspection passed: nested shared instances retain independent voltages and terminal currents, with saved and recoverable scope targets.');
