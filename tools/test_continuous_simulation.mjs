import {adapter as CircuitDocumentAdapter, simulation as CircuitSimulation} from '../packages/circuit-core/index.mjs';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {mock} from 'node:test';
const circuit=JSON.parse(await readFile(new URL('../docs/new-simulator/examples/switched-rc.json',import.meta.url)));
const compile=CircuitDocumentAdapter.compile;
const compiled=compile(circuit),projection=JSON.parse(compiled.canonical);
assert.equal(CircuitDocumentAdapter.fromProjection(projection,circuit.id).canonical,compiled.canonical);
const opened=structuredClone(circuit);opened.electrical.components.find(d=>d.id==='s1').parameters.closed=false;
assert.notEqual(compile(opened).canonical,compiled.canonical);
for(const value of [0,-1,Infinity,NaN]) {
 const bad=structuredClone(circuit);bad.electrical.components.find(d=>d.id==='c1').parameters.capacitance=value;
 assert.throws(()=>compile(bad),e=>e.code==='INVALID_DOCUMENT');
}
const unsafe=structuredClone(circuit);
unsafe.electrical.wires.push({id:'short-cap',from:{kind:'pin',componentId:'c1',pinId:'a'},to:{kind:'pin',componentId:'c1',pinId:'b'}});
assert.throws(()=>compile(unsafe),e=>e.code==='INVALID_DOCUMENT');
let rawTime=0,loads=0,switches=0;
const session=CircuitDocumentAdapter.createSession({load(){loads++;rawTime=0;},
 step(count){rawTime+=count*1e-5;return {time:rawTime,timeStep:1e-5,elements:compiled.mapping.map(()=>({current:0,voltages:[0,0]}))};},
 setSwitch(){switches++;return {time:rawTime};}});
session.installProjection(projection,circuit.id);session.step(10);
const ack=session.setSwitch('s1',false);
assert.equal(loads,1);assert.equal(switches,1);assert.equal(ack.appliedAtTime,0.0001);
assert.throws(()=>session.snapshot(),e=>e.code==='NO_FRAME');
session.reset();assert.equal(loads,2);

const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return {promise,resolve,reject};};
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const timers=new Map();let timerID=0;
const scheduleTask=(fn,delay)=>{const id=++timerID;timers.set(id,{fn,delay});return id;};
const cancelTask=id=>timers.delete(id);
const fire=()=>{assert.equal(timers.size,1);const [id,{fn}]=timers.entries().next().value;timers.delete(id);fn();};
const workers=[],events=[];let stepGate=null,switchGate=null,failStep=false,failSwitch=false;
function factory(options) {
 let state=null,time=0,seq=0;
 const worker={ready:Promise.resolve({}),terminated:false,
  async request(op,{target,payload}={}) {
   if(op==='installCircuit'){state=target;events.push(['install',target]);return {...target,sessionId:options.sessionId};}
   if(op==='step') {
    if(failStep){failStep=false;throw Object.assign(new Error('Solve failed'),{code:'ENGINE_FAILURE'});}
    events.push(['step',payload.count]);if(stepGate)await stepGate.promise;
    time+=payload.count*1e-5;
    return {protocolVersion:1,...state,sessionId:options.sessionId,time,timeStep:1e-5,frameSequence:++seq};
   }
   if(op==='setSwitch') {
    if(failSwitch){failSwitch=false;throw Object.assign(new Error('Restamp failed'),{code:'ENGINE_FAILURE',disposition:'faulted'});}
    events.push(['switch',payload.closed]);if(switchGate)await switchGate.promise;
    state=target;return {...state,sessionId:options.sessionId,appliedAtTime:time};
   }
   throw new Error(op);
  },terminate(){worker.terminated=true;}};
 workers.push(worker);return worker;
}
const simulation=CircuitSimulation.create({autoRun:false,workerFactory:factory,scheduleTask,cancelTask,batchSteps:10,intervalMs:0});
await simulation.setDocument(circuit);
const original=simulation.getState().accepted;
simulation.run();assert.equal(timers.size,1);fire();await tick();
assert.equal(simulation.getState().frame.time,0.0001);assert.equal(timers.size,1);
// A pause cancels a queued tick, while a pause during a batch drains exactly it.
await simulation.pause();assert.equal(timers.size,0);assert.equal(simulation.getState().status,'paused');
simulation.run();stepGate=deferred();fire();await tick();
let paused=false;const pausing=simulation.pause().then(()=>paused=true);
assert.equal(simulation.getState().status,'pausing');assert.equal(paused,false);assert.equal(timers.size,0);
stepGate.resolve();await pausing;stepGate=null;
assert.equal(simulation.getState().frame.time,0.0002);assert.equal(timers.size,0);
// Switch edits drain a pending batch and run in FIFO order before rescheduling.
simulation.run();stepGate=deferred();fire();await tick();
const before=events.length;
const open=simulation.setSwitch('s1',false),close=simulation.setSwitch('s1',true);
assert.equal(simulation.getState().status,'updating');assert.equal(simulation.getState().frame,null);
await tick();assert.equal(events.length,before,'No switch may overtake the current solve');
stepGate.resolve();await Promise.all([open,close]);stepGate=null;
assert.deepEqual(events.slice(before).map(e=>e[1]),[false,true]);
assert.equal(workers.length,1);assert.equal(simulation.getState().accepted.runEpoch,original.runEpoch);
assert.equal(simulation.getState().accepted.circuitRevision,3);assert.equal(timers.size,1);
await simulation.pause();
// setDocument classifies a sole switch edit as live as well.
await simulation.setDocument(opened);assert.equal(workers.length,1);assert.equal(simulation.getState().accepted.circuitRevision,4);
// Superseding a physical live request drains it before candidate installation.
switchGate=deferred();const changing=simulation.setSwitch('s1',true);await tick();
const replacement=structuredClone(circuit);replacement.electrical.components.find(d=>d.id==='r1').parameters.resistance=2000;
const replacing=simulation.setDocument(replacement);
assert.equal(workers.length,1);switchGate.resolve();assert.ok((await changing).superseded);await replacing;switchGate=null;
assert.equal(workers.length,2);assert.ok(workers[0].terminated);assert.equal(simulation.getState().runRequested,false);
// Reset preserves Run intent; disposal cancels all scheduled work.
simulation.run();await simulation.reset();assert.equal(timers.size,1);assert.equal(simulation.getState().status,'running');
failStep=true;simulation.run();fire();await tick();
assert.equal(simulation.getState().status,'error');assert.equal(simulation.getState().runRequested,false);assert.equal(timers.size,0);
await simulation.reset();simulation.run();failSwitch=true;
await assert.rejects(simulation.setSwitch('s1',false),e=>e.code==='ENGINE_FAILURE');
assert.equal(simulation.getState().status,'error');assert.equal(timers.size,0);assert.equal(simulation.getState().runRequested,false);
await simulation.reset();
simulation.run();simulation.dispose();assert.equal(timers.size,0);assert.equal(simulation.getState().status,'disposed');
// A switch requested by the activation observer is live, not another reset.
let early,editOnActivation,once=false;
const beforeEarly=workers.length;
early=CircuitSimulation.create({autoRun:false,workerFactory:factory,scheduleTask,cancelTask,onState:state=>{
 if(state.status==='paused' && !once){once=true;editOnActivation=early.setSwitch('s1',false);}
}});
await early.setDocument(circuit);await editOnActivation;
assert.equal(workers.length,beforeEarly+1);assert.equal(early.getState().accepted.circuitRevision,2);
assert.equal(early.getState().accepted.runEpoch,1);early.dispose();

const paced=CircuitSimulation.create({workerFactory:factory,scheduleTask,cancelTask,batchSteps:10,intervalMs:16});
await paced.setDocument(circuit);
const pacedIdentity=paced.getState().accepted;
paced.setRunPacing(1,200);
assert.equal(timers.values().next().value.delay,200);
fire();await tick();
assert.equal(paced.getState().frame.time,1e-5);
paced.setRunPacing(20,16);
paced.setRunPacing(30,16);
assert.equal(timers.values().next().value.delay,16);
stepGate=deferred();fire();await tick();
assert.deepEqual(events.at(-1),['step',30]);
paced.setRunPacing(0,16);
stepGate.resolve();await tick();stepGate=null;
assert.equal(timers.size,0);
assert.deepEqual(paced.getState().accepted,pacedIdentity);
assert.ok(paced.getState().runRequested);
const heldTime=paced.getState().frame.time;
await paced.setSwitch('s1',false);
fire();await tick();
assert.deepEqual(events.at(-1),['step',1]);
assert.equal(timers.size,0);
paced.setRunPacing(10,16);
fire();await tick();
assert.ok(paced.getState().frame.time>heldTime);
await paced.pause();
paced.setRunPacing(20,16);
assert.equal(timers.size,0);
assert.equal(paced.getState().runRequested,false);
paced.run();
paced.setRunPacing(0,16);
assert.equal(timers.size,0);
await paced.reset();
fire();await tick();
assert.deepEqual(events.at(-1),['step',1]);
assert.equal(timers.size,0);
paced.dispose();
const feedback=[];
const adaptive=CircuitSimulation.create({
 workerFactory:factory,scheduleTask,cancelTask,batchSteps:980,intervalMs:16,autoBatchBudgetMs:16,
 onFrame:(_frame,metadata)=>feedback.push(metadata?.preview??false)
});
await adaptive.setDocument(circuit);
fire();await tick();
assert.deepEqual(events.at(-1),['step',32],'First automatic batch starts with a conservative estimate');
assert.ok(timers.values().next().value.delay<16,'Worker execution counts toward the display interval');
stepGate=deferred();
await adaptive.setDocument(opened,{preview:true});
const queuedFeedback=[];
adaptive.requestPreview(()=>queuedFeedback.push(adaptive.getState().frame.time));
stepGate.resolve();stepGate=null;
await tick();
assert.deepEqual(events.at(-1),['step',1],'A live preview publishes the first solved sample immediately');
assert.equal(feedback.at(-1),true,'The editor can prioritize rendering a slider preview');
assert.equal(timers.values().next().value.delay,0,'Preview feedback schedules normal acquisition immediately');
assert.deepEqual(queuedFeedback,[],'A queued drag update cannot preempt normal acquisition');
fire();await tick();
assert.ok(events.at(-1)[1]>1,'Normal acquisition continues with the regular batch size');
assert.equal(feedback.at(-1),false);
assert.deepEqual(queuedFeedback,[adaptive.getState().frame.time]);
await adaptive.pause();
await adaptive.step(130);
assert.deepEqual(events.at(-1),['step',130],'Manual steps retain the requested count');
adaptive.dispose();
const previewRun=CircuitSimulation.create({workerFactory:factory,scheduleTask,cancelTask,batchSteps:26});
await previewRun.setDocument(circuit);
stepGate=deferred();fire();await tick();
const previewTimes=[];
previewRun.requestPreview(()=>assert.fail('Older pointer values must be coalesced'));
previewRun.requestPreview(()=>previewTimes.push(previewRun.getState().frame.time));
assert.deepEqual(previewTimes,[],'A running batch keeps its frame and samples');
stepGate.resolve();await tick();stepGate=null;
assert.deepEqual(previewTimes,[26*1e-5],'Latest preview runs before the next automatic batch');
assert.equal(timers.size,1);
previewRun.dispose();

// A slow preview must shrink the next interactive batch without changing steady pacing.
let clock = 0;
const now = mock.method(performance, 'now', () => clock);
const liveCounts = [], steadyCounts = [];
const dragRun = CircuitSimulation.create({
  workerFactory: ({sessionId}) => {
    let identity, sequence = 0;
    return {
      ready: Promise.resolve({liveStep: true}),
      terminate() {},
      async request(operation, {target, payload}) {
        if (target) identity = {...target, sessionId};
        if (operation === 'installCircuit') return identity;
        const count = (payload.liveStep ?? payload).count;
        const live = operation === 'setSwitch';
        (live ? liveCounts : steadyCounts).push(count);
        clock += count * (live ? 4 : .5);
        const frame = {protocolVersion: 1, ...identity, frameSequence: ++sequence};
        return live ? {...identity, frame} : frame;
      },
    };
  },
  scheduleTask, cancelTask, batchSteps: 64, autoBatchBudgetMs: 16,
});
try {
  await dragRun.setDocument(circuit);
  fire();
  await tick();
  await dragRun.setDocument(opened, {preview: true});
  await dragRun.setDocument(circuit, {preview: true});
  assert.deepEqual(liveCounts, [8, 2]);
  fire();
  await tick();
  // The next control edit still uses the preview estimate after a regular batch.
  await dragRun.setDocument(opened, {preview: true});
  assert.deepEqual(liveCounts, [8, 2, 2]);
  assert.deepEqual(steadyCounts, [32, 32]);
} finally {
  dragRun.dispose();
  now.mock.restore();
}
console.log('Continuous/live checks passed: bounded run, pause, FIFO edits, switch revisions, replacement drainage, run pacing and disposal.');
