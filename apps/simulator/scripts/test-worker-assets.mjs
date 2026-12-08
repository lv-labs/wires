// Execute the packaged classic worker and every relative import without a DOM.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve,sep} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import vm from 'node:vm'
import {adapter,falstad,geometry,signals} from '../../../packages/circuit-core/index.mjs'
import {inspectionFixture} from '../../../tools/subcircuit_inspection_fixtures.mjs'
const root=process.argv[2]
  ?pathToFileURL(resolve(process.argv[2],'engine')+sep)
  :new URL('../dist/engine/',import.meta.url)
for(const name of ['voltage-divider','rc-charge','opamp-noninverting','adder4-sc','ujtosc','analog','digital','alu74181']){
const replies=[]
const context=vm.createContext({console,URL,performance,setTimeout,clearTimeout,structuredClone,crypto,DedicatedWorkerGlobalScope:class {}})
context.self=context
context.location={href:new URL('revision-worker.js',root).href}
context.postMessage=reply=>replies.push(reply)
context.close=()=>{}
context.importScripts=(...names)=>{for(const name of names)vm.runInContext(readFileSync(new URL(name,root),'utf8'),context,{filename:name,timeout:10000})}
vm.runInContext(readFileSync(new URL('revision-worker.js',root),'utf8'),context,{timeout:10000})
assert.equal(replies[0]?.type,'ready',JSON.stringify(replies))
let requestId=0
function request(operation,extra={}){
 context.onmessage({data:{protocolVersion:1,sessionId:'vite-assets',requestId:++requestId,operation,...extra}})
 const reply=replies.at(-1);assert.ok(reply.ok,JSON.stringify(reply));return reply.result
}
request('initialize')
 const fixture=['analog','digital'].includes(name)?inspectionFixture(name):null
 const document=fixture?.root.document ?? (['adder4-sc','ujtosc','alu74181'].includes(name)
  ? falstad.importText(readFileSync(new URL(`../../../engine/upstream/src/com/lushprojects/circuitjs1/public/circuits/${name}.txt`,import.meta.url),'utf8')).document
  : JSON.parse(readFileSync(new URL(`../../../docs/new-simulator/examples/${name}.json`,import.meta.url),'utf8')))
 const initial={documentId:null,circuitRevision:0,runEpoch:0}
 const base={documentId:document.id,circuitRevision:requestId,runEpoch:requestId}
 request('installCircuit',{base:initial,target:base,payload:{circuit:JSON.parse(adapter.compile(document).canonical)}})
 if(name==='voltage-divider')document.probes.push(
  {id:'wire-current',kind:'current',wireId:'w1'},
  {id:'terminal-current',kind:'current',componentId:'r2',pinId:'a'},
  {id:'power',kind:'power',componentId:'r2'},
 )
 if(fixture)for(const side of ['high','low'])document.probes.push({id:side,kind:'voltage',hierarchy:{
  path:[fixture[side],fixture.nested],sheetId:geometry.subcircuitSheet(document,[fixture[side],fixture.nested]).document.id,
  target:{kind:'pin',componentId:fixture.device,pinId:fixture.outputPin},
 }})
 if(name==='alu74181'){
  const display=document.electrical.components.find(component=>component.kind==='instructionDisplay');
  const wire=document.electrical.wires.find(wire=>wire.from.componentId===display.id&&wire.from.pinId==='bus');
  for(const bit of [0,1,3,4])document.probes.push({id:`bit-${bit}`,kind:'voltage',busBit:{wireId:wire.id,bit}});
 }
 const scopeChannels=name==='voltage-divider'||name==='alu74181'||fixture
  ? signals.descriptors(geometry.scopeChannels(document).channels)
  : name==='ujtosc'
  ? geometry.scopeChannels(document).channels.filter(c=>c.kind==='voltage').map(({id,positive,negative})=>({id,positive,negative}))
  : []
 const frame=request('step',{base,payload:{count:name==='voltage-divider'?10:1000,channels:scopeChannels}})
 if(name==='voltage-divider'){
  assert.ok(Math.abs(frame.pinVoltages.r2.a-2.5)<1e-10)
  const {values}=frame.sampleBatch
  for(const id of ['wire-current','terminal-current'])assert.ok(values[id].every(value=>Math.abs(value-.0025)<1e-12))
  assert.ok(values.power.every(value=>Math.abs(value-.00625)<1e-12))
 }
 else if(name==='rc-charge')assert.ok(frame.pinVoltages.c1.a>4.99&&frame.pinVoltages.c1.a<5)
 else if(name==='adder4-sc'){
  const instance=document.electrical.components.find(c=>c.kind==='subcircuit')
  const pins=frame.pinVoltages[instance.id]
  const value=prefix=>[0,1,2,3].reduce((sum,bit)=>{
    const index=instance.parameters.ports.findIndex(({label})=>label===prefix+bit)
    return sum+(pins[`p${index}`]>2.5?2**bit:0)
  },0)
  assert.equal(value('out'),5)
  assert.equal(value('A')+value('B'),5)
 }else if(name==='ujtosc'){
  assert.equal(document.simulation.minTimeStep,5e-11)
  const {times,values}=frame.sampleBatch
  assert.ok(times.slice(1).some((time,index)=>time-times[index]<document.simulation.timeStep/2))
  assert.ok(Math.max(...values[scopeChannels[0].id])>5.8)
 }else if(name==='alu74181'){
  assert.deepEqual([0,1,3,4].map(bit=>frame.sampleBatch.values[`bit-${bit}`].at(-1)),[5,0,5,0]);
 }else if(fixture){
  const expected=name==='analog'?[3,1]:[0,5]
  const actual=['high','low'].map(side=>frame.sampleBatch.values[side].at(-1))
  assert.ok(actual.every((value,index)=>Math.abs(value-expected[index])<1e-9))
 }else {
  const gain=document.electrical.components.find(c=>c.id==='u1').parameters.gain
  assert.ok(Math.abs(frame.pinVoltages.u1.plus-1)<1e-10)
  assert.ok(Math.abs(frame.pinVoltages.u1.out-2*gain/(gain+2))<1e-10)
  assert.ok(Math.abs(frame.pinVoltages.u1.minus-frame.pinVoltages.u1.out/2)<1e-10)
 }
}
console.log(`Packaged worker imports, reference circuits, bus-bit traces and nested inspection passed: ${fileURLToPath(root)}`)
