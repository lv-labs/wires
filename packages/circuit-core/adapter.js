'use strict';
// Portable computation module: no DOM, renderer, storage or worker construction.
(() => {
  const registry=globalThis.CircuitCoreModules ||= {};
  const Catalog=typeof module==='object'&&module.exports?require('./catalog.js'):registry.catalog;
  const Geometry=typeof module==='object'&&module.exports?require('./geometry.js'):registry.geometry;
  const Document=typeof module==='object'&&module.exports?require('./document.js'):registry.document;
  const fail = (code, message) => { throw Object.assign(new Error(message), {code}); };
  const check = (condition, message) => { if (!condition) fail('INVALID_DOCUMENT', message); };
  const record = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const id = x => typeof x === 'string' && x.length > 0;
  const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  const key = parts => JSON.stringify(parts);
  const {outputSpecs,graphic,validateOutput}=Catalog;
  const catalog=new Map(Object.entries(Catalog.simulationModels).map(([kind,model])=>[kind,{...model,pins:model.postOrder}]));
  const magnetic=kind=>['transformer','tappedTransformer','customTransformer'].includes(kind);
  const contactClosed=d=>d.kind==='pushSwitch'?d.parameters.normallyClosed:d.parameters.closed;
  const spst=kind=>kind==='switch'||kind==='pushSwitch';
  const capacitor=kind=>['capacitor','polarizedCapacitor'].includes(kind);
  const analog=kind=>['analogSwitch','analogSpdtSwitch'].includes(kind);
  // Output markers have no electrical effect; logic output is a passive read-only
  // probe (plus an optional 1 MΩ pulldown). Standalone markers need no floating warning.
  const displayOnly=({kind,parameters})=>['output','logicOutput','testPoint','labeledNode','decimalDisplay','instructionDisplay','dataExport','audioOutput','stopTrigger'].includes(kind)||
    kind==='sevenSegment'&&parameters.diodeDirection===0;
  const logicSource=kind=>kind==='logicInput';
  const railSource=kind=>['voltageRail','variableVoltage','sweepSource','antennaSource','amSource','fmSource','noiseSource'].includes(kind);
  const logicMode=kind=>kind==='logic'||kind==='numeric'||kind==='ternary';
  const flipFlop=Catalog.flipFlopKind;
  // ChipElm stamps each output as an implicit ground-referenced voltage source.
  const nextChip=kind=>['latch','halfAdder','fullAdder'].includes(kind);
  function chipOutputs(device){
    const {kind}=device;
    if(kind==='delayBuffer')return ['out'];
    if(Catalog.discreteChipKind(kind))return Catalog.discreteChipLayout(kind,device.parameters).pins.filter(pin=>pin[3]).map(pin=>pin[0]);
    if(Catalog.counterKind(kind))return Object.keys(device.pins).filter(pin=>pin.startsWith('Q')||pin==='carry');
    if(kind==='fullAdder'&&device.parameters.busMode)return ['S','carryOut'];
    return {latch:['O0','O1','O2','O3'],halfAdder:['sum','carry'],fullAdder:['S0','S1','S2','S3','carryOut'],currentConveyor:['x']}[kind] ||
      (flipFlop(kind)?['Q','Qn']:[]);
  }
  // Legacy ChipElm post coordinates for the canonical horizontal 2x3 body.
  function chipPostPoints(kind,x,p){
    if(kind==='latch')return [...[0,1,2,3].map(i=>[x,128-i*32]),...[0,1,2,3].map(i=>[x+96,128-i*32]),[x,160]];
    if(kind==='halfAdder')return [[x+96,32],[x+96,64],[x,32],[x,64]];
    if(kind==='fullAdder')return p.busMode?Catalog.fullAdderBusPosts.map(([,column,row])=>[x+32*(column+1),32+32*row]):
      [...[0,1,2,3].map(i=>[x,128-i*32]),...[0,1,2,3].map(i=>[x,256-i*32]),...[0,1,2,3].map(i=>[x+96,192-i*32]),[x,288],[x+96,32]];
    return Catalog.flipFlopLayout(kind,p).map(([,column,row])=>[x+32*(column+1),32+32*row]);
  }
  function analogPairs(device,ground){
    if(device.kind==='timer555'){
      const {supply,control,out,discharge,ground:groundPin=ground}=device.pins;
      // The output is driven through 1 Ω to either side of the divider, and
      // discharge can connect to ground through 10 Ω. These are possible DC paths.
      return [[supply,control],[control,groundPin],[out,groundPin],[discharge,groundPin]];
    }
    if(device.kind==='relay'){
      const p=device.pins,pairs=[[p.coilA,p.coilB]];
      for(let i=1;i<=device.parameters.poleCount;i++){
        pairs.push([p['common'+i],p['nc'+i]],[p['common'+i],p['no'+i]]);
        if(device.parameters.pulldown)pairs.push([p['nc'+i],ground],[p['no'+i],ground]);
      }
      return pairs;
    }
    if(Catalog.memoryChipKind(device.kind))return device.parameters.busMode?[[device.pins.D,ground]]:
      Array.from({length:device.parameters.dataBits},(_,i)=>[device.pins['D'+i],ground]);
    if(device.kind==='customLogic'&&!chipOutputs(device).length)
      return Object.entries(device.pins).filter(([name])=>name.startsWith('Q')).map(([,pin])=>[pin,ground]);
    if(device.kind==='busTransceiver')
      return Array.from({length:device.parameters.dataBits},(_,i)=>[[device.pins['A'+i],ground],[device.pins['B'+i],ground]]).flat();
    if(device.kind==='comparator')return [[device.pins.out,ground]];
    if(device.kind==='nortonAmp')return Object.values(device.pins).map(pin=>[pin,ground]);
    if(device.kind==='tristateBuffer')return [[device.pins.out,ground]];
    if(device.kind==='analogMultiplexer')return Array.from({length:2**device.parameters.selectBits},(_,i)=>[device.pins['I'+i],device.pins.out]);
    if(!analog(device.kind))return [];
    const p=device.pins,pairs=device.kind==='analogSwitch'?[[p.a,p.b]]:[[p.common,p.a],[p.common,p.b]];
    if(device.parameters.pulldown)for(const pin of [p.a,p.b])pairs.push([pin,ground]);
    return pairs;
  }
  const modelFor=c=>{const model=Catalog.componentModel(c);return {...model,pins:model.postOrder};};
  const bipolar=kind=>['npn','pnp'].includes(kind);
  const fet=kind=>['nmos','pmos','njfet','pjfet'].includes(kind);
  const unaryLogic=kind=>['inverter','schmittTrigger','invertingSchmittTrigger'].includes(kind);
  const logic=kind=>unaryLogic(kind)||['andGate','nandGate','orGate','norGate','xorGate','xnorGate'].includes(kind);
  function controlledSourcePairs(device){
    if(!Catalog.controlledSourceKind(device.kind))return [];
    const {kind,pins,parameters:{inputCount}}=device;
    const pairs=[];
    if(Catalog.currentControlled(kind))for(let row=0;row<inputCount;row+=2){
      const letter=String.fromCharCode(97+row/2);
      pairs.push([pins[letter+'Plus'],pins[letter+'Minus']]);
    }
    if(Catalog.controlledVoltageOutput(kind))pairs.push([pins.outPlus,pins.outMinus]);
    return pairs;
  }
  function windingOrSwitchPairs(device){
    const p=device.pins;
    if(device.kind==='voltageControlledOscillator')return [[p.input,p.resistor1],[p.capA,p.capB]];
    if(device.kind==='npnDarlington'||device.kind==='pnpDarlington')return [[p.base,p.emitter],[p.collector,p.emitter]];
    if(device.kind==='unijunction')return [[p.base1,p.base2],[p.emitter,p.base1]];
    if(device.kind==='opampReal')return [[p.out,p.positiveSupply],[p.out,p.negativeSupply]];
    if(device.kind==='optocoupler')return [[p.anode,p.cathode],[p.collector,p.emitter]];
    if(device.kind==='motorProtectionSwitch')return [1,2,3].map(i=>[p['in'+i],p['out'+i]]);
    if(device.kind==='timeDelayRelay')return [[p.supply,p.return],[p.input,p.out]];
    if(device.kind==='gyrator')return [[p.port1Plus,p.port1Minus],[p.port2Plus,p.port2Minus]];
    if(device.kind==='scr')return [[p.anode,p.cathode],[p.gate,p.cathode]];
    if(device.kind==='triac')return [[p.mt2,p.mt1],[p.gate,p.mt1]];
    if(device.kind==='triode')return [[p.plate,p.cathode]];
    if(device.kind==='ammeter')return [[p.a,p.b]];
    if(device.kind==='wattmeter')return [[p.returnIn,p.returnOut],[p.currentIn,p.currentOut]];
    if(device.kind==='threePhaseMotor')return Object.keys(p).slice(1).map(pin=>[p.U1,p[pin]]);
    if(device.kind==='ledArray')return Array.from({length:device.parameters.rows},(_,row)=>
      Array.from({length:device.parameters.columns},(_,col)=>[p['R'+row],p['C'+col]])).flat();
    if(device.kind==='sevenSegment'&&p.common)
      return Object.entries(p).filter(([pin])=>pin!=='common').map(([,net])=>[p.common,net]);
    if(device.kind==='voltmeter')return device.parameters.resistance>0?[[p.a,p.b]]:[];
    if(device.kind==='transmissionLine')return [[p.left,p.leftReturn],[p.right,p.rightReturn]];
    if(device.kind==='tappedTransformer')return [[p.p1,p.p2],[p.s1,p.tap],[p.tap,p.s2]];
    if(device.kind==='customTransformer')return [[p.p1a,p.p1b],[p.p2a,p.p2b],[p.sa,p.sb]];

    if(device.kind==='transformer')return [[p.p1,p.p2],[p.s1,p.s2]];
    if(Catalog.switchKind(device.kind))return Catalog.switchPairs(device);

    return [];
  }
  function exactFields(value, fields, label) {
    check(record(value) && Object.keys(value).length === fields.length &&
      fields.every(field => Object.hasOwn(value, field)), label + ': unexpected or missing fields');
  }
  function unique(values, label) {
    check(Array.isArray(values), label + ' must be an array');
    const result = new Map();
    for (const value of values) {
      check(record(value) && id(value.id), label + ': expected nonempty string ID');
      check(!result.has(value.id), label + ': duplicate ID ' + value.id);
      result.set(value.id, value);
    }
    return result;
  }

  function outputPostPoints(device,x){
    const {kind}=device;
    if(Catalog.counterKind(kind)){
      const {pins}=Catalog.counterLayout(kind,{...device.parameters,...(kind==='ringCounter'?{}:{lsbFirst:false})});
      return pins.map(([,column,row])=>[x+32*(1+column),32+32*row]);
    }
    if(Catalog.controlledSourceKind(kind))
      return Catalog.controlledSourcePosts(kind,device.parameters.inputCount).map(([,col,row])=>[x+32*(1+col),32+32*row]);
    if(kind==='relay')return Catalog.relayPostOffsets(device.parameters.poleCount,1).map(([a,b])=>[x+64*a,32+16*b]);
    if(kind==='timer555')return Catalog.timerPostOffsets.map(([col,row])=>[x+32*(1+col),32+32*row]);
    if(kind==='currentConveyor')return Catalog.conveyorPostOffsets.map(([col,row])=>[x+32*(1+col),32+32*row]);
    if(kind==='timeDelayRelay')return [[x,64],[x+96,64],[x,32],[x+96,32]];
    if(kind==='wattmeter')return [[x,64],[x+64,64],[x,32],[x+64,32]];
    if(kind==='instructionDisplay'&&device.parameters.busMode)return [[x,32]];
    if(Catalog.displayChipKind(kind)){
      const {pins}=Catalog.displayChipLayout(kind,{...device.parameters,lsbFirst:false});
      return pins.map(([,column,row])=>[x+32*(1+column),32+32*row]);
    }
    if(kind==='threePhaseMotor')return [[x,0],[x+64,64],[x,32],[x+64,32],[x,64],[x+64,0]];
    if(kind==='busSplitter')return [[x,32],...Array.from({length:device.parameters.bits},(_,i)=>[x+96,32+32*(device.parameters.bits-1-i)])];
    return null;
  }
  function semiconductorPostPoints(kind,x) {
    if (kind==='npnDarlington')return [[x,32],[x+64,16],[x+64,48]];
    if (kind==='pnpDarlington')return [[x,32],[x+64,48],[x+64,16]];
    if (kind==='unijunction')return [[x,32],[x+64,64],[x+64,32]];
    if (kind==='comparator'||kind==='opampReal'||kind==='nortonAmp')return [[x,16],[x,48],[x+64,32],...(kind==='opampReal'?[[x+32,0],[x+32,64]]:[])];
    if (kind==='ota')return [[x,0],[x,64],[x,32],[x+80,0],[x+96,32]];
    if (kind==='optocoupler')return [[x,32],[x,64],[x+96,32],[x+96,64]];
    if (kind==='motorProtectionSwitch')return [0,48,96].flatMap(dx=>[[x+dx,32],[x+dx,224]]);
    if (kind==='gyrator')return [[x,32],[x+64,32],[x,64],[x+64,64]];
    if (kind==='tristateBuffer')return [[x,32],[x+64,32],[x+32,48]];
    if (kind==='scr'||kind==='triac') return [[x,32],[x+64,32],[x+64,0]];
    if (kind==='triode') return [[x+64,0],[x,32],[x+48,64]];
    return null;
  }
  function outputRecord(d,x){
    const p=d.parameters,enc=encodeURIComponent;
    if(Catalog.controlledSourceKind(d.kind))return {flags:0,parameters:` ${p.inputCount} ${enc(p.expression)||'%00'}`};
    const records={
      npnDarlington:()=>({flags:0,parameters:` 1 ${p.beta1} ${p.beta2}`}),
      pnpDarlington:()=>({flags:0,parameters:` -1 ${p.beta1} ${p.beta2}`}),
      unijunction:()=>({flags:0,parameters:''}),
      comparator:()=>({flags:0,parameters:''}),
      nortonAmp:()=>({flags:0,parameters:''}),
      opampReal:()=>({flags:0,parameters:` ${p.slewRate} ${p.initialCompensationVoltage} ${p.currentLimit} ${p.modelType}`}),
      ota:()=>({flags:0,parameters:` ${p.negativeSupply} ${p.positiveSupply}`}),
      optocoupler:()=>({flags:0,parameters:` ${p.ctr} ${p.diodeModel}`}),
      crystal:()=>({flags:p.showFrequency?2:0,parameters:` ${p.parallelCapacitance} ${p.seriesCapacitance} ${p.inductance} ${p.resistance}`}),
      gyrator:()=>({flags:0,parameters:` ${p.resistance}`}),
      delayBuffer:()=>({flags:0,parameters:` ${p.delay} ${p.threshold} ${p.highVoltage}`}),
      tristateBuffer:()=>({flags:0,parameters:` ${p.onResistance} ${p.offResistance} ${p.pulldownResistance} ${p.highVoltage}`}),
      variableVoltage:()=>({flags:0,parameters:` 6 ${p.voltage} ${Math.max(p.minVoltage,p.maxVoltage)} ${Math.min(p.minVoltage,p.maxVoltage)} 0 0.5 ${enc(p.label)||'%00'}`}),
      sweepSource:()=>({flags:(p.logarithmic?1:0)|(p.bidirectional?2:0),parameters:` ${p.minFrequency} ${p.maxFrequency} ${p.amplitude} ${p.sweepTime}`}),
      antennaSource:()=>({flags:0,parameters:''}),
      amSource:()=>({flags:0,parameters:` ${p.carrierFrequency} ${p.signalFrequency} ${p.amplitude}`}),
      fmSource:()=>({flags:0,parameters:` ${p.carrierFrequency} ${p.signalFrequency} ${p.amplitude} ${p.deviation}`}),
      noiseSource:()=>({flags:0,parameters:` 6 40 ${p.amplitude} ${p.offset} 0 0.5`}),
      sparkGap:()=>({flags:0,parameters:` ${p.onResistance} ${p.offResistance} ${p.breakdownVoltage} ${p.holdingCurrent}`}),
      memristor:()=>({flags:0,parameters:` ${p.onResistance} ${p.offResistance} ${p.initialDopedWidth} ${p.totalWidth} ${p.mobility} 0`}),
      relayCoil:()=>({flags:0,parameters:` ${enc(p.label)||'%00'} ${p.inductance} ${p.initialCoilCurrent} ${p.onCurrent} ${p.coilResistance} ${p.offCurrent} ${p.switchingTime} ${p.mode} ${p.initialState} ${p.initialPosition}`}),
      relayContact:()=>({flags:p.normallyClosed?2:0,parameters:` ${enc(p.label)||'%00'} ${p.onResistance} ${p.offResistance} ${p.initialPosition}`}),
      timeDelayRelay:()=>({flags:0,parameters:` ${p.onDelay} ${p.offDelay} ${p.onResistance} ${p.offResistance}`}),
      motorProtectionSwitch:()=>({flags:0,parameters:` ${p.resistance} ${p.i2t} ${p.initiallyTripped} ${enc(p.label)||'%00'}`}),
      relay:()=>({flags:p.pulldown?16:0,parameters:' '+['poleCount','inductance','initialCoilCurrent','onResistance',
        'offResistance','onCurrent','coilResistance','offCurrent','switchingTime','initialPosition'].map(k=>p[k]).join(' ')}),
      timer555:()=>({flags:(p.resetPin?2:0)|(p.groundPin?4:0),parameters:` ${p.initialOutputVoltage}`}),
      currentConveyor:()=>({flags:0,parameters:` ${p.gain}`}),
      tunnelDiode:()=>({flags:0,parameters:''}),
      // Fuse artwork and sensor slider labels belong to the React editor. The
      // headless worker retains its fixed drawing flags/placeholder UI labels.
      fuse:()=>({flags:0,parameters:` ${p.resistance} ${p.i2t} 0 false`}),
      photoresistor:()=>({flags:0,parameters:` ${p.position} Light`}),
      thermistor:()=>({flags:0,parameters:` ${p.resistance25} ${p.resistance50} ${p.minTemperature} ${p.maxTemperature} ${p.position} Temperature`}),
      scr:()=>({flags:1,parameters:` 0 0 ${p.triggerCurrent} ${p.holdingCurrent} ${p.gateResistance}`}),
      diac:()=>({flags:0,parameters:` ${p.onResistance} ${p.offResistance} ${p.breakdownVoltage} ${p.holdingCurrent}`}),
      triac:()=>({flags:0,parameters:` ${p.triggerCurrent} ${p.holdingCurrent} ${p.gateResistance} false`}),
      varactor:()=>({flags:0,parameters:` 0 ${p.capacitance}`}),
      triode:()=>({flags:2,parameters:` ${p.mu} ${p.kg1}`}),
      lamp:()=>({flags:0,parameters:` ${p.initialTemperature} ${p.nominalPower} ${p.nominalVoltage} ${p.warmTime} ${p.coolTime}`}),
      labeledNode:()=>({flags:4,parameters:' '+enc('private-net-'+x)}),
      // Meter scale/body choices are renderer-only; preserve the worker's fixed
      // drawing flags and Auto scale without changing resistance or statistics.
      voltmeter:()=>({flags:3,parameters:` ${p.mode} 0 ${p.resistance}`}),
      ohmmeter:()=>({flags:0,parameters:` ${p.current} ${p.maxVoltage}`}),
      ammeter:()=>({flags:3,parameters:` ${p.mode} 0`}),
      wattmeter:()=>({flags:0,parameters:` 32 ${p.mode}`}),
      testPoint:()=>({flags:1,parameters:` ${p.mode} ${enc(p.label)||'%00'}`}),
      decimalDisplay:()=>({flags:p.highVoltage===5?0:8192,
        parameters:` ${p.highVoltage===5?'':p.highVoltage+' '}${p.bitCount} ${p.mode}`}),
      sevenSegment:()=>({flags:p.highVoltage===5?0:8192,
        parameters:` ${p.highVoltage===5?'':p.highVoltage+' '}${p.segments} ${p.extra} ${p.diodeDirection}`}),
      instructionDisplay:()=>({flags:0,parameters:` ${p.threshold} ${enc(p.lookup)||'%00'}${p.busMode?' '+(p.bitCount??4):p.bitCount===undefined?'':' '+p.bitCount}`}),
      busInput:()=>({flags:0,parameters:` ${p.bits} ${p.value} ${p.highVoltage} ${p.lowVoltage}`}),
      busSplitter:()=>({flags:0,parameters:` ${p.bits}`}),
      ledArray:()=>({flags:0,parameters:` ${p.columns} ${p.rows}`}),
      dataExport:()=>({flags:0,parameters:` ${p.capacity}`}),
      audioOutput:()=>({flags:0,parameters:` ${p.duration} ${p.sampleRate} 1`}),
      stopTrigger:()=>({flags:0,parameters:` ${p.threshold} ${p.direction} ${p.delay}`}),
      dcMotor:()=>({flags:0,parameters:' '+['inductance','resistance','torqueConstant','backEmfConstant','inertia','friction','gearRatio','loadTorque'].map(k=>p[k]).join(' ')}),
      threePhaseMotor:()=>({flags:0,parameters:' '+['statorResistance','rotorResistance','statorInductance','rotorInductance','mutualInductance','friction','inertia'].map(k=>p[k]).join(' ')})
    };
    if (unaryLogic(d.kind)) return {flags:0,parameters:` ${p.slewRate} ${p.lowerThreshold} ${p.upperThreshold} ${p.highVoltage} ${p.lowVoltage}`};
    return records[d.kind]();
  }

  function expandSubcircuits(document) {
    Document.validate(document);
    const components=[],junctions=[],wires=[];
    const usedNames=new Set(document.electrical.components.flatMap(({parameters})=>[parameters.name,parameters.label,parameters.linkLabel].filter(Boolean)));
    let labelNumber=0;
    const globalNames=new Map();
    function scopedName(names,original) {
      if(!names.has(original)){
        let name;
        do{name=`subcircuit net ${++labelNumber}`;}while(usedNames.has(name));
        usedNames.add(name);
        names.set(original,name);
      }
      return names.get(original);
    }
    const fixedLogicLevels=new Set(['busInput','logicInput','schmittTrigger','invertingSchmittTrigger']);
    function expand(sheet,path=[],ports=new Map(),highVoltage){
      const {electrical}=sheet;
      const labels=new Map(),instances=new Map();
      const globals=new Set(electrical.components
        .filter(component=>component.kind==='labeledNode'&&component.parameters.scope==='global')
        .map(component=>component.parameters.name));
      const scoped=id=>Geometry.subcircuitElementId(path,id);
      const componentId=id=>ports.get(id)??scoped(id);
      function localName(original){
        return scopedName(labels,original);
      }
      for(const component of electrical.components){
        if(component.kind==='subcircuit'){
          const instance=Document.subcircuitParameters(sheet,component);
          const pins=new Map(instance.ports.map((port,i)=>[`p${i}`,Geometry.subcircuitPortId(componentId(component.id),`p${i}`)]));
          const childPorts=new Map(instance.ports.map((port,i)=>[port.terminal,pins.get(`p${i}`)]));
          instances.set(component.id,pins);
          expand(instance.circuit,[...path,component.id],childPorts,highVoltage??component.parameters.highVoltage);
          continue;
        }
        let {parameters}=component;
        if(highVoltage!==undefined&&Object.hasOwn(parameters,'highVoltage')&&!fixedLogicLevels.has(component.kind))
          parameters={...parameters,highVoltage};
        if(component.kind==='labeledNode'){
          const name=parameters.name;
          if(globals.has(name))parameters={...parameters,name:scopedName(globalNames,name)};
          else if(path.length)parameters={...parameters,name:localName(name)};
        }
        if(path.length){
          if(['relayCoil','relayContact'].includes(component.kind))parameters={...parameters,label:localName(parameters.label)};
          if(Catalog.switchKind(component.kind)&&parameters.linkLabel){
            parameters={...parameters,linkLabel:localName(parameters.linkLabel)};
          }
        }
        components.push({...component,id:componentId(component.id),parameters});
      }
      for(const item of electrical.junctions)junctions.push({id:scoped(item.id)});
      const resolve=ref=>{
        if(ref.kind==='junction')return {kind:'junction',junctionId:scoped(ref.junctionId)};
        const pins=instances.get(ref.componentId);
        return {kind:'pin',componentId:pins?pins.get(ref.pinId):componentId(ref.componentId),pinId:pins?'in':ref.pinId};
      };
      for(const wire of electrical.wires)wires.push({id:scoped(wire.id),from:resolve(wire.from),to:resolve(wire.to)});
    }
    expand(document);
    check(components.length+junctions.length+wires.length<=150000,'Expanded subcircuit graph is too large');
    return {components,junctions,wires};
  }

  function validateBusWidths(document) {
    const electrical=document.electrical.components.some(c=>c.kind==='subcircuit')
      ? expandSubcircuits(document):document.electrical;
    check(!Geometry.busConnections({electrical}).conflicts.length,
      'Incompatible bus widths across sheets. Disconnect the incompatible global bus before changing the width.');
  }

  function compile(document) {
    check(record(document) && document.schemaVersion === 1 && id(document.id), 'Expected version 1 document and ID');
    exactFields(document.electrical, ['components', 'junctions', 'wires'], 'electrical graph');
    let simulation;
    try{simulation=Document.validateSimulation(document.simulation);}catch(error){fail('INVALID_DOCUMENT',error.message);}
    const {components:parts,junctions:points,wires:connectionsGraph}=document.electrical.components?.some(c=>c?.kind==='subcircuit')
      ? expandSubcircuits(document):document.electrical;
    const components = unique(parts, 'components');
    Catalog.validateSharedDiodeModels([...components.values()]);
    Catalog.validateSharedTransistorModels([...components.values()]);
    const junctions = unique(points, 'junctions');
    const wires = unique(connectionsGraph, 'wires');
    check(components.size > 0, 'Circuit must contain components');
    const parent = new Map();
    const rank = new Map();
    function add(k) { parent.set(k, k); rank.set(k, 0); }
    function find(k) {
      let root = k;
      while (parent.get(root) !== root) root = parent.get(root);
      while (k !== root) { const next = parent.get(k); parent.set(k, root); k = next; }
      return root;
    }
    function join(a, b) {
      a = find(a); b = find(b);
      if (a === b) return;
      if (rank.get(a) < rank.get(b)) [a, b] = [b, a];
      parent.set(b, a);
      if (rank.get(a) === rank.get(b)) rank.set(a, rank.get(a) + 1);
    }
    const ground = key(['global-ground']); add(ground);
    let grounds = 0;
    const devices = [...components.values()].sort((a, b) => compare(a.id, b.id)).map(component => {
      check(Object.keys(component).every(field => ['id', 'kind', 'modelVersion', 'reference', 'parameters'].includes(field)),
        'Unexpected component field: ' + component.id);
      const model = catalog.has(component.kind)?modelFor(component):null;
      if (!model || component.modelVersion !== 1)
        fail('UNSUPPORTED_MODEL', 'Unsupported model/version: ' + component.kind + ' (' + component.id + ')');
      let parameters;
      if(outputSpecs[component.kind]){
        try{parameters=validateOutput(component,document.simulation.timeStep);}catch(error){check(false,component.id+': '+error.message);}
        if(component.kind==='voltmeter')delete parameters.showVoltage;
        if(component.kind==='labeledNode'){
          delete parameters.boxStyle;
          delete parameters.internal;
          delete parameters.scope;
        }
        if(component.kind==='instructionDisplay'&&parameters.bitCount===4)delete parameters.bitCount;
        if(component.kind==='instructionDisplay'&&!parameters.busMode)delete parameters.busMode;
      }
      else if(Catalog.switchKind(component.kind)){
        parameters=Catalog.validateSwitchParameters(component.kind,component.parameters);
      }else if(component.kind==='transmissionLine'){
        exactFields(component.parameters,['delay','impedance'],component.id);const {delay,impedance}=component.parameters,steps=Math.floor(delay/document.simulation.timeStep);
        check(Number.isFinite(delay)&&delay>0&&Number.isFinite(impedance)&&impedance>0&&Number.isFinite(1/impedance)&&steps>=1&&steps<=100000,component.id+': line delay must span 1 to 100000 timesteps and impedance must be positive');parameters={delay,impedance};
      }else if(component.kind==='customTransformer'){
        exactFields(component.parameters,['inductance','coupling','turns1','turns2','turns3','integration'],component.id);
        const {inductance,coupling,turns1,turns2,turns3,integration}=component.parameters,ls=[turns1,turns2,turns3].map(n=>n*n*inductance),product=ls[0]*ls[1]*ls[2],det=product*(1-coupling)**2*(1+2*coupling);
        check(Number.isFinite(inductance)&&inductance>0&&[turns1,turns2,turns3].every(n=>Number.isFinite(n)&&n!==0)&&Number.isFinite(coupling)&&coupling>0&&coupling<1&&ls.every(l=>Number.isFinite(l)&&l>0)&&ls.every(l=>ls.every(m=>Number.isFinite(l*m)&&l*m>0))&&Number.isFinite(det)&&det>0&&Number.isFinite(1/det)&&['backwardEuler','trapezoidal'].includes(integration),component.id+': invalid custom transformer');
        parameters={inductance,coupling,turns1,turns2,turns3,integration};
      }else if (component.kind === 'resistor') {
        exactFields(component.parameters, ['resistance'], component.id);
        const r = component.parameters.resistance;
        check(Number.isFinite(r) && r > 0 && Number.isFinite(1 / r), component.id + ': invalid resistance');
        parameters = {resistance: r};
      } else if (component.kind === 'output') {
        exactFields(component.parameters, ['showVoltage'], component.id);
        check(typeof component.parameters.showVoltage === 'boolean', component.id + ': showVoltage must be boolean');
        parameters = {showVoltage: component.parameters.showVoltage};
      } else if (component.kind === 'logicOutput') {
        exactFields(component.parameters, ['threshold', 'mode', 'pulldown'], component.id);
        const {threshold, mode, pulldown} = component.parameters;
        check(Number.isFinite(threshold) && logicMode(mode) && typeof pulldown === 'boolean', component.id + ': invalid logic output');
        parameters = {threshold, mode, pulldown};
      } else if (component.kind === 'logicInput') {
        const hasMomentary=Object.hasOwn(component.parameters,'momentary');
        exactFields(component.parameters, ['state', 'highVoltage', 'lowVoltage', 'mode',...(hasMomentary?['momentary']:[])], component.id);
        const {state, highVoltage, lowVoltage, mode, momentary} = component.parameters;
        check(logicMode(mode) && Number.isInteger(state) && state >= 0 && state <= (mode === 'ternary' ? 2 : 1) &&
          Number.isFinite(highVoltage) && Number.isFinite(lowVoltage) && Number.isFinite(highVoltage - lowVoltage) && (!hasMomentary||typeof momentary==='boolean'),
          component.id + ': invalid logic input state or voltage');
        parameters = {state, highVoltage, lowVoltage, mode};
      } else if(Catalog.discreteChipKind(component.kind)){
        parameters=Catalog.validateDiscreteChip(component.kind,component.parameters);
        if(component.kind==='rom'&&!parameters.busMode)delete parameters.busMode;
        if(component.kind==='multiplexer'){
          if(!parameters.inputMode)delete parameters.inputMode;
          if(parameters.inputMode!==2||parameters.dataBusWidth===4)delete parameters.dataBusWidth;
          if(!parameters.busSelect)delete parameters.busSelect;
        }
      } else if(Catalog.counterKind(component.kind)){
        parameters=Catalog.validateCounterParameters(component.kind,component.parameters);
        if(!parameters.busMode)delete parameters.busMode;
      } else if(nextChip(component.kind)){
        const fields=['highVoltage',...(component.kind==='latch'?['initialValue','edgeTriggered']:[]),
          ...(component.kind==='fullAdder'&&Object.hasOwn(component.parameters,'busMode')?['busMode']:[])];
        exactFields(component.parameters,fields,component.id);
        const p=component.parameters;
        check(Number.isFinite(p.highVoltage)&&p.highVoltage>0,component.id+': invalid chip logic voltage');
        if(component.kind==='latch')check(Number.isInteger(p.initialValue)&&p.initialValue>=0&&p.initialValue<=15,component.id+': initial value must be 0 to 15');
        if(component.kind==='latch')check(typeof p.edgeTriggered==='boolean',component.id+': invalid latch mode');
        parameters=Object.fromEntries(fields.map(field=>[field,p[field]]));
        if(component.kind==='fullAdder'){
          check(!Object.hasOwn(p,'busMode')||typeof p.busMode==='boolean',component.id+': invalid adder bus mode');
          if(!parameters.busMode)delete parameters.busMode;
        }
      } else if (flipFlop(component.kind)) {
        parameters=Catalog.flipFlopParameters(component.kind,component.parameters);
      } else if(component.kind==='transformer'||component.kind==='tappedTransformer'){
        const hasReverse=component.kind==='transformer'&&Object.hasOwn(component.parameters,'reverseSecondary');
        const hasSaturation=component.kind==='transformer'&&Object.hasOwn(component.parameters,'saturationCurrent');
        exactFields(component.parameters,['inductance','ratio','coupling','integration',...(hasReverse?['reverseSecondary']:[]),...(hasSaturation?['saturationCurrent']:[])],component.id);
        check(!hasReverse||typeof component.parameters.reverseSecondary==='boolean',component.id+': invalid secondary orientation');
        const {inductance,ratio,coupling,integration}=component.parameters;
        const l2=inductance*ratio*ratio/(component.kind==='tappedTransformer'?4:1),mutual=coupling*Math.sqrt(inductance*l2),det=inductance*l2-mutual*mutual;
        check(Number.isFinite(inductance)&&inductance>0&&Number.isFinite(ratio)&&ratio>0&&Number.isFinite(coupling)&&coupling>0&&coupling<1&&Number.isFinite(det)&&det>0&&Number.isFinite(1/det)&&['backwardEuler','trapezoidal'].includes(integration),component.id+': invalid transformer inductance, ratio, coupling or integration');
        parameters={inductance,ratio,coupling,integration};
        if(hasSaturation){
          const current=component.parameters.saturationCurrent;
          check(Number.isFinite(current)&&current>=0&&(current===0||Number.isFinite(1/current)&&Number.isFinite(current*ratio)&&Number.isFinite(1/(current*ratio))),component.id+': invalid saturation current');
          if(current>0)parameters.saturationCurrent=current;
        }
      } else if(Catalog.diodeKind(component.kind)){
        parameters=Catalog.validateDiodeParameters(component.kind,component.parameters);
      } else if(analog(component.kind)){
        exactFields(component.parameters,['onResistance','offResistance','threshold','inverted','pulldown'],component.id);
        const {onResistance,offResistance,threshold,inverted,pulldown}=component.parameters;
        check([onResistance,offResistance].every(r=>Number.isFinite(r)&&r>0&&Number.isFinite(1/r))&&Number.isFinite(threshold)&&typeof inverted==='boolean'&&typeof pulldown==='boolean',component.id+': invalid analog switch parameters');
        parameters={onResistance,offResistance,threshold,inverted,pulldown};
      } else if(bipolar(component.kind)){
        parameters=Catalog.validateTransistorParameters(component.parameters);
      } else if(fet(component.kind)){
        if(Catalog.mosfetKind(component.kind))parameters=Catalog.validateMosfetParameters(component.parameters);
        else {exactFields(component.parameters,['threshold','beta'],component.id);const {threshold,beta}=component.parameters;
        check(Number.isFinite(threshold)&&Number.isFinite(beta)&&beta>0,component.id+': invalid FET parameters');parameters={threshold,beta};}
      } else if(logic(component.kind)){
        if(Catalog.gateKind(component.kind))parameters=Catalog.validateGateParameters(component.parameters);
        else {
          exactFields(component.parameters,['highVoltage','slewRate'],component.id);
          const {highVoltage,slewRate}=component.parameters;
          check(Number.isFinite(highVoltage)&&highVoltage>0&&Number.isFinite(slewRate)&&slewRate>0,component.id+': invalid inverter parameters');parameters={highVoltage,slewRate};
        }
      } else if (component.kind === 'inductor') {
        const hasSaturation=Object.hasOwn(component.parameters,'saturationCurrent');
        exactFields(component.parameters, ['inductance','initialCurrent','integration',...(hasSaturation?['saturationCurrent']:[])], component.id);
        const {inductance,initialCurrent,integration}=component.parameters;
        check(Number.isFinite(inductance)&&inductance>0&&Number.isFinite(initialCurrent)&&['backwardEuler','trapezoidal'].includes(integration),component.id+': invalid inductor');
        parameters={inductance,initialCurrent,integration};
        if(hasSaturation){
          const current=component.parameters.saturationCurrent;
          check(Number.isFinite(current)&&current>=0&&(current===0||Number.isFinite(1/current)),component.id+': invalid saturation current');
          if(current>0)parameters.saturationCurrent=current;
        }
      } else if (component.kind === 'currentSource') {
        exactFields(component.parameters,['current','maxVoltage'],component.id);
        const {current,maxVoltage}=component.parameters;
        check(Number.isFinite(current)&&Number.isFinite(maxVoltage)&&maxVoltage>=0,component.id+': invalid current source');parameters={current,maxVoltage};
      } else if (component.kind === 'potentiometer') {
        const displayFields = ['label', 'showValues'].filter(field => record(component.parameters) && Object.hasOwn(component.parameters, field));
        exactFields(component.parameters, ['resistance', 'position', ...displayFields], component.id);
        const {resistance,position,label,showValues}=component.parameters;
        check(!displayFields.includes('label') || typeof label === 'string', component.id + ': invalid potentiometer slider label');
        check(!displayFields.includes('showValues') || typeof showValues === 'boolean', component.id + ': invalid potentiometer show values setting');
        check(Number.isFinite(resistance)&&resistance>0&&Number.isFinite(1/resistance)&&Number.isFinite(position)&&position>=0&&position<=1,component.id+': invalid potentiometer');parameters={resistance,position};
      } else if (capacitor(component.kind)) {
        const polarized=component.kind==='polarizedCapacitor';
        const hasSeries=Object.hasOwn(component.parameters,'seriesResistance');
        exactFields(component.parameters, ['capacitance', 'initialVoltage', 'integration',...(hasSeries?['seriesResistance']:[]),...(polarized?['maxReverseVoltage']:[])], component.id);
        const {capacitance, initialVoltage, integration, seriesResistance=0} = component.parameters;
        check(Number.isFinite(capacitance) && capacitance > 0 && Number.isFinite(initialVoltage) &&
          ['trapezoidal', 'backwardEuler'].includes(integration) && Number.isFinite(seriesResistance) &&
          seriesResistance>=0 && (seriesResistance===0||Number.isFinite(1/seriesResistance)), component.id + ': invalid capacitor');
        parameters = {capacitance, initialVoltage, integration,...(seriesResistance?{seriesResistance}:{})};
        if(polarized){
          const {maxReverseVoltage}=component.parameters;
          check(Number.isFinite(maxReverseVoltage)&&maxReverseVoltage>=0,component.id+': invalid maximum reverse voltage');
          parameters.maxReverseVoltage=maxReverseVoltage;
        }
      } else if (component.kind === 'opamp') {
        exactFields(component.parameters, ['gain', 'minOutput', 'maxOutput'], component.id);
        const {gain, minOutput, maxOutput} = component.parameters;
        check(Number.isFinite(gain) && gain > 0 && Number.isFinite(minOutput) && Number.isFinite(maxOutput) &&
          minOutput < maxOutput && Number.isFinite(maxOutput-minOutput), component.id + ': invalid op-amp gain or output limits');
        parameters = {gain, minOutput, maxOutput};
      } else if ((component.kind === 'voltageSource' || component.kind === 'voltageRail')) {
        exactFields(component.parameters, ['waveform'], component.id);
        const waveform = component.parameters.waveform;
        check(record(waveform), component.id + ': expected waveform');
        if(waveform.kind === 'dc') {
          exactFields(waveform, ['kind', 'voltage'], component.id + ' waveform');
          check(Number.isFinite(waveform.voltage), component.id + ': invalid voltage');
          parameters = {waveform: {kind: 'dc', voltage: waveform.voltage}};
        } else if(['sine','square','triangle','sawtooth','pulse'].includes(waveform.kind)) {
          const duty=['square','pulse'].includes(waveform.kind);
          exactFields(waveform, ['kind', 'amplitude', 'frequency', 'offset', ...(duty?['dutyCycle']:[]),...(Object.hasOwn(waveform,'phase')?['phase']:[])], component.id + ' waveform');
          const {amplitude, frequency, offset}=waveform;
          if(Object.hasOwn(waveform,'phase'))check(Number.isFinite(waveform.phase),'Phase must be finite radians');
          check(Number.isFinite(amplitude) && (waveform.kind !== 'sine' || amplitude >= 0) && Number.isFinite(frequency) && frequency > 0 &&
            Number.isFinite(2*Math.PI*frequency) && Number.isFinite(offset) && Number.isFinite(offset+amplitude) &&
            Number.isFinite(offset-amplitude), component.id + ': invalid ' + waveform.kind + ' amplitude, frequency or offset');
          if(duty)check(Catalog.validDutyCycle(waveform.dutyCycle),component.id+': duty cycle must be between 0 and 1');
          parameters = {waveform: {kind: waveform.kind, amplitude, frequency, offset, ...(duty?{dutyCycle:waveform.dutyCycle}:{}),...(Object.hasOwn(waveform,'phase')&&waveform.phase!==0?{phase:waveform.phase}:{})}};
        } else fail('UNSUPPORTED_MODEL', 'Unsupported voltage-source waveform');
      } else {
        exactFields(component.parameters, [], component.id); parameters = {}; grounds++;
      }
      for (const pin of model.pins) {
        const terminal = key(['pin', component.id, pin]); add(terminal);
        if (component.kind === 'ground') join(terminal, ground);
      }
      return {id: component.id, kind: component.kind, modelVersion: 1, parameters};
    });
    for(let i=devices.length-1;i>=0;i--)if(graphic(devices[i].kind))devices.splice(i,1);
    check(devices.length>0,'No electrical components to simulate');
    for (const [j, value] of junctions) {
      exactFields(value, ['id'], 'junction');
      add(key(['junction', j]));
    }
    function endpoint(ref) {
      check(record(ref), 'Expected wire endpoint');
      if (ref.kind === 'pin') {
        exactFields(ref, ['kind', 'componentId', 'pinId'], 'pin endpoint');
        const c = components.get(ref.componentId);
        check(c && modelFor(c).pins.includes(ref.pinId), 'Unknown component/pin endpoint');
        return key(['pin', ref.componentId, ref.pinId]);
      }
      exactFields(ref, ['kind', 'junctionId'], 'junction endpoint');
      check(ref.kind === 'junction' && junctions.has(ref.junctionId), 'Unknown junction endpoint');
      return key(['junction', ref.junctionId]);
    }
    for (const wire of wires.values()) {
      exactFields(wire, ['id', 'from', 'to'], 'wire');
      join(endpoint(wire.from), endpoint(wire.to));
    }
    const labels=new Map();for(const device of devices)if(device.kind==='labeledNode'){const terminal=key(['pin',device.id,'in']),name=device.parameters.name;if(labels.has(name))join(terminal,labels.get(name));else labels.set(name,terminal);}
    const groups = new Map();
    for (const device of devices) for (const pin of modelFor(device).pins) {
      const root = find(key(['pin', device.id, pin]));
      if (!groups.has(root)) groups.set(root, []);
      groups.get(root).push([device.id, pin]);
    }
    const terminalNets = new Map();
    const netWidths = new Map();
    const nets = [...groups].map(([root, terminals]) => {
      terminals.sort((a, b) => compare(a[0], b[0]) || compare(a[1], b[1]));
      const grounded = root === find(ground);
      const netKey = key([grounded, terminals]);
      const widths=new Set(terminals.filter(([c])=>components.get(c).kind!=='labeledNode').map(([c,p])=>Catalog.pinWidth(components.get(c),p)));
      check(widths.size<=1,'Incompatible bus widths on connected pins: '+terminals.map(([c,p])=>c+'.'+p).join(', '));
      if(widths.size)netWidths.set(netKey,widths.values().next().value);
      for (const [c, p] of terminals) terminalNets.set(key(['pin', c, p]), netKey);
      return {key: netKey, ground: grounded, terminals};
    }).sort((a, b) => compare(a.key, b.key));
    for (const device of devices) device.pins = Object.fromEntries(modelFor(device).pins.map(pin =>
      [pin, terminalNets.get(key(['pin', device.id, pin]))]));

    // Retain ideal-loop guards; floating islands use the legacy solver stabilization.
    const adjacency = new Map(nets.map(net => [net.key, new Set()]));
    const sourceParent = new Map(nets.map(net => [net.key, net.key]));
    const shortParent = new Map(sourceParent);
    function root(parent, k) { while (parent.get(k) !== k) k = parent.get(k); return k; }
    const sourceRoot = k => root(sourceParent, k);
    const shortRoot = k => root(shortParent, k);
    const groundNet = nets.find(net => net.ground)?.key || ground;
    if(!adjacency.has(groundNet)){adjacency.set(groundNet,new Set());sourceParent.set(groundNet,groundNet);shortParent.set(groundNet,groundNet);}
    // Transmission line returns may be at zero through Falstad's floating-net
    // stabilization. The native model checks their solved voltages during stepping.
    for (const device of devices) {
      if (railSource(device.kind) || logicSource(device.kind) || device.kind==='busInput') {
        const idealPin = railSource(device.kind) ? device.pins.p : device.kind==='busInput'?device.pins.bus:device.pins.out;
        adjacency.get(idealPin).add(groundNet);adjacency.get(groundNet).add(idealPin);
        const a=sourceRoot(idealPin), b=sourceRoot(groundNet);
        check(a!==b,'Unsupported ideal source/rail loop: '+device.id);sourceParent.set(a,b);
      }
      if (device.kind === 'opamp'||device.kind==='nortonAmp'||logic(device.kind)) {
        const a=sourceRoot(device.pins.out), b=sourceRoot(groundNet);
        check(a !== b, 'Unsupported ideal op-amp output/source loop: ' + device.id);
        sourceParent.set(a,b);
      }
      for(const output of chipOutputs(device)){
        const a=sourceRoot(device.pins[output]), b=sourceRoot(groundNet);
        check(a!==b, 'Unsupported ideal '+(flipFlop(device.kind)?'flip-flop':'chip')+' output loop: '+device.id);
        sourceParent.set(a,b);
      }
      for(const [left,right] of controlledSourcePairs(device)){
        const a=sourceRoot(left),b=sourceRoot(right);
        check(a!==b,'Unsupported ideal controlled-source loop: '+device.id);
        sourceParent.set(a,b);
        adjacency.get(left).add(right);adjacency.get(right).add(left);
      }
      for(const [left,right] of windingOrSwitchPairs(device)){
        adjacency.get(left).add(right);adjacency.get(right).add(left);
        const wireEquivalent=['spdtSwitch','dpdtSwitch','mbbSwitch','crossSwitch','ammeter'].includes(device.kind)&&!(device.parameters.onResistance>0);
        if(wireEquivalent||device.kind==='wattmeter'&&!(device.parameters.onResistance>0)||
          device.kind==='voltageControlledOscillator'&&left===device.pins.input&&right===device.pins.resistor1){
          const a=sourceRoot(left),b=sourceRoot(right);check(a!==b,'Unsupported ideal switch loop: '+device.id);sourceParent.set(a,b);
          if(wireEquivalent)shortParent.set(shortRoot(left),shortRoot(right));
        }
      }
      for(const [left,right] of analogPairs(device,groundNet)){adjacency.get(left).add(right);adjacency.get(right).add(left);}
      if(device.kind==='logicOutput'&&device.parameters.pulldown){
        adjacency.get(device.pins.in).add(groundNet);adjacency.get(groundNet).add(device.pins.in);
      }
      if(bipolar(device.kind)){
        for(const end of [device.pins.collector,device.pins.emitter]){adjacency.get(device.pins.base).add(end);adjacency.get(end).add(device.pins.base);}
      }
      if(fet(device.kind)){
        adjacency.get(device.pins.source).add(device.pins.drain);adjacency.get(device.pins.drain).add(device.pins.source);
        if(device.pins.body){for(const terminal of [device.pins.source,device.pins.drain]){adjacency.get(device.pins.body).add(terminal);adjacency.get(terminal).add(device.pins.body);}}
        if(device.kind.includes('jfet')){adjacency.get(device.pins.gate).add(device.pins.source);adjacency.get(device.pins.source).add(device.pins.gate);}
      }
      if(device.kind==='potentiometer'){
        const {a,b,wiper}=device.pins;
        for(const end of [a,b]){adjacency.get(end).add(wiper);adjacency.get(wiper).add(end);}
        if(device.parameters.position===0||device.parameters.position===1){
          const end=sourceRoot(device.parameters.position===0?a:b),tap=sourceRoot(wiper);
          check(end!==tap,'Unsupported ideal potentiometer loop: '+device.id);sourceParent.set(end,tap);
        }
      }
      const pins = Object.values(device.pins);
      if (pins.length === 2 && device.kind!=='delayBuffer' && !Catalog.discreteChipKind(device.kind) && !Catalog.controlledSourceKind(device.kind) && !logic(device.kind)&&device.kind!=='voltmeter') {
        if (!spst(device.kind) || contactClosed(device)) {
          adjacency.get(pins[0]).add(pins[1]); adjacency.get(pins[1]).add(pins[0]);
        }
        const shortingContact=spst(device.kind)&&contactClosed(device)&&!(device.parameters.onResistance>0);
        if (device.kind === 'voltageSource' || shortingContact) {
          const a = sourceRoot(pins[0]), b = sourceRoot(pins[1]);
          check(a !== b, 'Unsupported ideal source/switch loop: ' + device.id);
          sourceParent.set(a, b);
          if(shortingContact)shortParent.set(shortRoot(pins[0]),shortRoot(pins[1]));
        }
      }
    }
    const openSources=[];
    // Report open current sources; let the original solver substitute its large
    // resistance so disconnecting a lead does not block the entire document.
    for(const source of devices.filter(d=>['currentSource','ohmmeter'].includes(d.kind)&&d.parameters.maxVoltage===0&&d.parameters.current!==0)){
      const paths=new Map([...adjacency.keys()].map(k=>[k,new Set()]));
      const link=(a,b)=>{paths.get(a).add(b);paths.get(b).add(a);};
      for(const d of devices){
        if(['currentSource','ohmmeter'].includes(d.kind))continue;
        for(const pair of [...windingOrSwitchPairs(d),...analogPairs(d,groundNet),...controlledSourcePairs(d)])link(...pair);
        const pins=Object.values(d.pins);
        if(pins.length===2&&d.kind!=='delayBuffer'&&!Catalog.discreteChipKind(d.kind)&&!Catalog.controlledSourceKind(d.kind)&&!logic(d.kind)&&d.kind!=='voltmeter'&&(!spst(d.kind)||contactClosed(d)))link(pins[0],pins[1]);
        if(bipolar(d.kind)){link(d.pins.base,d.pins.collector);link(d.pins.base,d.pins.emitter);}
        if(fet(d.kind)){link(d.pins.source,d.pins.drain);if(d.pins.body){link(d.pins.body,d.pins.source);link(d.pins.body,d.pins.drain);}if(d.kind.includes('jfet'))link(d.pins.gate,d.pins.source);}
        if(d.kind==='potentiometer'){link(d.pins.a,d.pins.wiper);link(d.pins.b,d.pins.wiper);}
        if(railSource(d.kind)||logicSource(d.kind))link(railSource(d.kind)?d.pins.p:d.pins.out,groundNet);
        if(d.kind==='logicOutput'&&d.parameters.pulldown)link(d.pins.in,groundNet);
        if(d.kind==='opamp'||logic(d.kind))link(d.pins.out,groundNet);
        for(const output of chipOutputs(d))link(d.pins[output],groundNet);
      }
      const reached=new Set([source.pins.a]),queue=[source.pins.a];
      for(let i=0;i<queue.length;i++)for(const next of paths.get(queue[i]))if(!reached.has(next)){reached.add(next);queue.push(next);}
      // Open sources use the original solver's high-resistance fallback.
      if(!reached.has(source.pins.b))openSources.push(source.id);
    }
    // The native pre-stamp pass handles bypassed capacitors and stabilizes
    // capacitor-only loops. Keep the explicit guard for independent source loops.
    for (const device of devices) if (capacitor(device.kind)&&!device.parameters.seriesResistance) {
      const pins=Object.values(device.pins);
      const passiveA=shortRoot(pins[0]),passiveB=shortRoot(pins[1]);
      if(pins[0]!==pins[1]&&passiveA===passiveB)continue;
      const a = sourceRoot(pins[0]), b = sourceRoot(pins[1]);
      check(a !== b, 'Unsupported ideal capacitor/source loop: ' + device.id);
      sourceParent.set(a, b);
      shortParent.set(passiveA,passiveB);
    }
    // OpAmpElm has an implicit ground-referenced output source, but no input
    // conductance. Unreferenced inputs use legacy floating-node stabilization.
    // A lone output/logic-output marker has no electrical effect, so seed only
    // its own single-terminal net when producing floating-node warnings.
    const reached = new Set([groundNet, ...nets.filter(net => net.ground).map(net => net.key),
      ...devices.filter(device=>device.kind==='opamp'||logic(device.kind)).map(device=>device.pins.out),
      ...devices.flatMap(device=>chipOutputs(device).map(output=>device.pins[output])),
      ...devices.filter(displayOnly).flatMap(device=>Object.values(device.pins))
        .filter(net=>nets.find(n=>n.key===net).terminals.every(([id])=>displayOnly(components.get(id))))]);
    const queue = [...reached];
    for (let i = 0; i < queue.length; i++) for (const next of adjacency.get(queue[i]))
      if (!reached.has(next)) { reached.add(next); queue.push(next); }
    // Falstad references floating islands through its existing 100 MΩ stabilization.
    // Preserve their actual terminals; warnings do not block simulation.
    const diagnostics = nets.filter(net => !net.ground && net.terminals.length === 1).map(net => ({
      code: 'UNCONNECTED_PIN', severity: 'warning', message: 'Pin has no external connection',
      pins: net.terminals.map(([componentId, pinId]) => ({componentId, pinId}))
    }));
    for(const net of nets.filter(net=>!reached.has(net.key)))diagnostics.push({code:'FLOATING_NET',severity:'warning',message:'Floating node uses Falstad reference stabilization',pins:net.terminals.map(([componentId,pinId])=>({componentId,pinId}))});
    for(const componentId of openSources)diagnostics.push({code:'OPEN_CURRENT_SOURCE',severity:'warning',message:'Open current source uses Falstad high-resistance fallback',componentId});
    const projection = {devices, nets, simulation};
    const canonical = JSON.stringify(projection);
    const hubs = new Map(nets.map((net, i) => [net.key, [32 + i * 64, -1024]]));
    check(32 + Math.max(devices.length, nets.length) * 512 < 2147483647, 'Circuit exceeds coordinate limit');
    const records = [], connections = [], mapping = [], terminalConnections = [];
    let groundIndex = null;
    let extraWidth=0;
    devices.forEach((device, index) => {
      const model = modelFor(device);
      // GroundElm implicitly joins ground symbols. Emitting extra explicit hub
      // wires as well would make redundant loops in legacy wire-current analysis.
      // All public ground pins alias the one physical reference element instead.
      if (device.kind === 'ground' && groundIndex !== null) {
        mapping.push({id: device.id, index: groundIndex, pins: [...model.pins], sign: null});
        return;
      }
      const engineIndex = records.length;
      if (device.kind === 'ground') groundIndex = engineIndex;
      const x = 32 + index * 512 + extraWidth;
      if(Catalog.shiftChipKind(device.kind)){
        // Keep each synthetic footprint clear of the next device's posts.
        extraWidth+=Math.max(0,(device.parameters.bits+4)*32-512);
        check(x+512+extraWidth<2147483647,'Circuit exceeds coordinate limit');
      }
      let parameters = '';
      let flags = 0;
      if(outputSpecs[device.kind]){const encoding=outputRecord(device,x);parameters=encoding.parameters;flags=encoding.flags;}
      if (Catalog.diodeKind(device.kind) && Object.hasOwn(device.parameters,'model')) {
        flags=2;
        const p=device.parameters,m=p.model;
        parameters=typeof m==='string'?' '+m:' custom '+Object.values(Catalog.resolveDiodeModel(m)).join(' ');
        if(device.kind==='led')parameters+=` ${p.red} ${p.green} ${p.blue} ${p.maxCurrent}`;
      }
      if (device.kind === 'resistor') parameters = ' ' + device.parameters.resistance;
      if (device.kind === 'voltageSource' || device.kind === 'voltageRail') {
        const w=device.parameters.waveform;
        const code={sine:1,square:2,triangle:3,sawtooth:4,pulse:5}[w.kind];
        if(w.kind==='pulse')flags=4;
        parameters=w.kind==='dc'?' 0 40 ' + w.voltage + ' 0 0 0.5':` ${code} ${w.frequency} ${w.amplitude} ${w.offset} ${w.phase??0} ${w.dutyCycle??0.5}`;
      }
      if (capacitor(device.kind)) {
        flags = device.parameters.integration === 'backwardEuler' ? 2 : 0;
        parameters = ` ${device.parameters.capacitance} ${device.parameters.initialVoltage} ${device.parameters.initialVoltage}`;
        if(device.parameters.seriesResistance){
          flags|=4;
          parameters+=` ${device.parameters.seriesResistance}`;
        }
        if(device.kind==='polarizedCapacitor')parameters+=` ${device.parameters.maxReverseVoltage}`;
      }
      if(device.kind==='pushSwitch')parameters=` ${device.parameters.normallyClosed?0:1} true`;
      if(device.kind==='mbbSwitch')parameters=` ${device.parameters.position} false 0`;
      if(device.kind==='tappedTransformer'){flags=device.parameters.integration==='backwardEuler'?2:0;parameters=` ${device.parameters.inductance} ${device.parameters.ratio} 0 0 0 ${device.parameters.coupling}`;}
      if(device.kind==='customTransformer'){const p=device.parameters;flags=p.integration==='backwardEuler'?2:0;parameters=` ${p.inductance} ${p.coupling} ${[p.turns1,p.turns2,p.turns3].map(n=>String(n).replace('e+','e')).join(',').replace(/,([^,]*)$/,':$1')} 3 0 0 0`;}
      if(device.kind==='transmissionLine')parameters=` ${device.parameters.delay} ${device.parameters.impedance} 32 0`;
      if(analog(device.kind)){flags=(device.parameters.inverted?1:0)|(device.parameters.pulldown?2:0);parameters=` ${device.parameters.onResistance} ${device.parameters.offResistance} ${device.parameters.threshold}`;}
      if(device.kind==='transformer'){flags=device.parameters.integration==='backwardEuler'?2:0;parameters=` ${device.parameters.inductance} ${device.parameters.ratio} 0 0 ${device.parameters.coupling} ${device.parameters.saturationCurrent??0}`;}
      if(device.kind==='spdtSwitch'){flags=1;parameters=` ${device.parameters.position} false 0 2`;}
      if(device.kind==='dpdtSwitch')parameters=` ${device.parameters.position} false 2`;
      if(device.kind==='led'&&!Object.hasOwn(device.parameters,'model')){flags=1;parameters=` ${device.parameters.forwardVoltage} 1 0 0 ${device.parameters.maxCurrent}`;}
      if(device.kind==='zener'&&!Object.hasOwn(device.parameters,'model')){flags=1;parameters=` ${device.parameters.forwardVoltage} ${device.parameters.breakdownVoltage}`;}
      if(device.kind==='output')flags=device.parameters.showVoltage?1:0;
      if(device.kind==='logicOutput'){
        flags=(device.parameters.mode==='ternary'?1:0)|(device.parameters.mode==='numeric'?2:0)|(device.parameters.pulldown?4:0);
        parameters=' '+device.parameters.threshold;
      }
      if(device.kind==='logicInput'){
        flags=(device.parameters.mode==='ternary'?1:0)|(device.parameters.mode==='numeric'?2:0);
        parameters=` ${device.parameters.state} false ${device.parameters.highVoltage} ${device.parameters.lowVoltage}`;
      }
      if(flipFlop(device.kind)){
        const {highVoltage,initialState,resetPin,setPin,invertReset,positiveEdge}=device.parameters;
        if(highVoltage!==5)flags|=8192;
        if(resetPin)flags|=2;
        if(setPin||positiveEdge)flags|=4;
        if(invertReset)flags|=8;
        parameters=highVoltage!==5?` ${highVoltage}`:'';
        parameters+=` ${initialState?highVoltage:0} ${initialState?0:highVoltage}`;
      }
      if(Catalog.counterKind(device.kind)){
        const p=device.parameters,bits=p.bits??4,ring=device.kind==='ringCounter',custom=p.highVoltage!==5;
        flags=(custom?8192:0)|(ring?(p.clockInhibit?2:0)|(!p.invertReset?4:0):
          device.kind==='counter'?(p.upDown?4:0)|(p.negativeEdge?8:0):0);
        if(p.busMode)flags|=16384;
        const savedOutputs=Array.from({length:bits},(_,index)=>(p.initialValue>>(ring?index:bits-1-index))&1?p.highVoltage:0);
        const tail=ring?[]:device.kind==='counter'?[p.invertReset,p.modulus]:[p.modulus];
        parameters=' '+[bits,...(custom?[p.highVoltage]:[]),...savedOutputs,...tail].join(' ');
      }
      if(Catalog.discreteChipKind(device.kind)){
        const p=device.parameters,custom=(p.highVoltage??5)!==5;
        flags=(custom?8192:0)|(p.invertedOutput||p.blankPin?2:0)|(p.strobePin||p.blankOnF?4:0);
        if(p.busSelect)flags|=8;
        const fields=[...(custom?[p.highVoltage]:[])];
        if(p.selectBits!==undefined)fields.push(p.selectBits);
        if(p.inputMode)fields.push(p.inputMode,p.dataBusWidth??4);
        if(p.bits!==undefined)fields.unshift(p.bits);
        if(p.segmentMode!==undefined)fields.push(p.segmentMode);
        if(device.kind==='analogMultiplexer')fields.push(p.onResistance,p.offResistance,p.threshold);
        if(device.kind==='monostable')fields.push(p.retriggerable,p.delay);
        if(Catalog.shiftChipKind(device.kind)){
          if(p.serialInput)flags|=2;
          fields.push(p.initialValue);
        }
        if(device.kind==='customLogic'){
          fields.push(...[p.modelName,p.inputLabels,p.outputLabels,p.rules,p.initialOutputs].map(value=>encodeURIComponent(value)||'%00'));
        }
        if(Catalog.memoryChipKind(device.kind)){
          flags|=(p.reloadOnReset?2:0)|(p.hexDisplay?4:0);
          if(p.busMode)flags|=16384;
          fields.push(p.addressBits,p.dataBits,encodeURIComponent(p.contents)||'%00');
        }
        if(device.kind==='busTransceiver')fields.push(p.dataBits);
        if(device.kind==='sequenceGenerator'){
          flags|=2|(p.playOnce?4:0)|(p.resetPin?8:0);
          fields.push(p.sequence.length);
          for(let i=0;i<p.sequence.length;i+=32)
            fields.push([...p.sequence.slice(i,i+32)].reduce((word,bit,index)=>word|(Number(bit)<<index),0));
        }
        if(fields.length)parameters=' '+fields.join(' ');
      }
      if(nextChip(device.kind)){
        const p=device.parameters,custom=p.highVoltage!==5;
        flags=(custom?8192:0)|(device.kind==='latch'?2|(p.edgeTriggered?0:4):device.kind==='fullAdder'?2:0);
        if(p.busMode)flags|=16384;
        parameters=(device.kind==='halfAdder'?'':' 4')+(custom?' '+p.highVoltage:'');
        if(device.kind==='latch')parameters+=' '+[0,1,2,3].map(bit=>(p.initialValue>>bit)&1?p.highVoltage:0).join(' ');
      }
      if(bipolar(device.kind))flags=(device.parameters.swapTerminals?1:0)|(device.parameters.drawCircle?2:0);
      if(bipolar(device.kind))parameters=` ${device.kind==='pnp'?-1:1} 0 0 ${device.parameters.beta}`;
      if(bipolar(device.kind)&&(Object.hasOwn(device.parameters,'model')||device.parameters.swapTerminals||device.parameters.drawCircle)) {
        const m=device.parameters.model??'default';
        parameters+=typeof m==='string'?' '+m:' custom '+Object.values(Catalog.resolveTransistorModel(m)).join(' ');
      }
      if(fet(device.kind)){flags=device.kind.startsWith('p')?1:0;parameters=` ${device.parameters.threshold} ${device.parameters.beta}`;}
      if(Catalog.mosfetKind(device.kind)){
        const p=device.parameters;
        flags|=(p.bodyDiode?32:0)|(p.bodyTerminal?64:0)|(p.showBulk===false?16:0)|(p.digitalSymbol?4:0)|(p.showBodyDiode?128:0)|(p.swapTerminals?8:0);
      }
      if(Catalog.gateKind(device.kind))flags=(device.parameters.schmittInputs?2:0)|(device.parameters.invertInputs?4:0);
      if(logic(device.kind)&&!outputSpecs[device.kind])parameters=device.kind==='inverter'?` ${device.parameters.slewRate} ${device.parameters.highVoltage}`:` ${device.parameters.inputCount??2} ${device.parameters.initialOutputVoltage??0} ${device.parameters.highVoltage} ${device.parameters.propagationDelay??0}`;
      if(device.kind==='inductor'){
        flags=device.parameters.integration==='backwardEuler'?2:0;
        parameters=` ${device.parameters.inductance} ${device.parameters.initialCurrent} ${device.parameters.initialCurrent} ${device.parameters.saturationCurrent??0}`;
      }
      if(device.kind==='currentSource')parameters=` ${device.parameters.current} ${device.parameters.maxVoltage}`;
      if(device.kind==='potentiometer')parameters=` ${device.parameters.resistance} ${device.parameters.position} Resistance`;
      if (device.kind === 'switch') parameters = ` ${device.parameters.closed ? 0 : 1} false`;
      if (device.kind === 'opamp') {
        flags=8;parameters=` ${device.parameters.maxOutput} ${device.parameters.minOutput} 1000000 0 0 ${device.parameters.gain}`;
      }
      if(Catalog.switchKind(device.kind)&&Object.keys(device.parameters).some(k=>Object.hasOwn(Catalog.switchDefaults(device.kind),k))){
        const p={...Catalog.switchDefaults(device.kind),...device.parameters};
        const pos=device.kind==='switch'?(p.closed?0:1):device.kind==='pushSwitch'?(p.normallyClosed?0:1):p.position;
        flags=(p.iecSymbol?2:0)|(device.kind==='spdtSwitch'&&p.centerOff&&p.throwCount===2?1:0);
        parameters=` ${pos} ${p.momentary} ${p.onResistance} ${encodeURIComponent(p.linkLabel)||'%00'}`;
        if(device.kind==='spdtSwitch')parameters+=` ${p.group} ${p.throwCount}`;
        if(device.kind==='mbbSwitch')parameters+=` ${p.group}`;
        if(device.kind==='dpdtSwitch')parameters+=` ${p.poleCount}`;
      }
      const semiconductorPosts=semiconductorPostPoints(device.kind,x);
      const pot=device.kind==='potentiometer',three=bipolar(device.kind)||fet(device.kind)||(logic(device.kind)&&!unaryLogic(device.kind));
      const multiSwitch=['spdtSwitch','dpdtSwitch','mbbSwitch','crossSwitch','tappedTransformer','customTransformer','transmissionLine'].includes(device.kind)||analog(device.kind),transformer=device.kind==='transformer';
      const chip=Catalog.discreteChipKind(device.kind)||Catalog.displayChipKind(device.kind)||Catalog.counterKind(device.kind)||Catalog.controlledSourceKind(device.kind)||flipFlop(device.kind)||nextChip(device.kind)||['wattmeter','threePhaseMotor','timer555','relay','currentConveyor','timeDelayRelay','busSplitter'].includes(device.kind);
      const type=device.kind==='instructionDisplay'&&device.parameters.busMode?'ins':model.type;
      records.push(`${type} ${x} 32 ${device.kind==='ota'?x+96:chip?x+64:device.kind==='opamp'?x+32:pot||three||multiSwitch||transformer||semiconductorPosts?x+64:x} ${chip?32:device.kind==='opamp'||three||multiSwitch||semiconductorPosts?32:pot?0:64} ${flags}${parameters}`);
      const widths=model.pins.map(pin=>netWidths.get(device.pins[pin])??1);
      mapping.push({id: device.id, kind: device.kind, index: engineIndex, pins: [...model.pins], sign: model.sign,
        ...(widths.some(width=>width>1)?{widths}:{})});
      const discretePosts=Catalog.discreteChipKind(device.kind)?
        Catalog.discreteChipLayout(device.kind,{...device.parameters,lsbFirst:false}).pins.map(([,column,row])=>[x+32*(1+column),32*(1+row)]):null;
      const chipPosts=discretePosts||Catalog.switchPostPoints(device,x)|| (Catalog.mosfetKind(device.kind)?[[x,32],[x+64,device.parameters.swapTerminals?16:48],[x+64,device.parameters.swapTerminals?48:16],...(Catalog.activeBody(device.parameters)?[[x+64,32]]:[])]:null)|| (bipolar(device.kind)?[[x,32],[x+64,(device.kind==='pnp')!==!!device.parameters.swapTerminals?48:16],[x+64,(device.kind==='pnp')!==!!device.parameters.swapTerminals?16:48]]:null)|| (Catalog.gateKind(device.kind)?[...Catalog.gateOffsets(device.parameters.inputCount??2).map(y=>[x,32-y]),[x+64,32]]:null)||outputPostPoints(device,x)|| (chip?chipPostPoints(device.kind,x,device.parameters):null);
      model.pins.forEach((pin, post) => {
        const [hx, hy] = hubs.get(device.pins[pin]);
        const [px,py]=semiconductorPosts?semiconductorPosts[post]:device.kind==='tappedTransformer'?[[x,32],[x,96],[x+64,32],[x+64,64],[x+64,96]][post]:device.kind==='customTransformer'?[[x,32],[x,64],[x,80],[x,112],[x+64,32],[x+64,112]][post]:device.kind==='transmissionLine'?[[x,64],[x+64,64],[x,32],[x+64,32]][post]:device.kind==='mbbSwitch'?[[x,32],[x+64,16],[x+64,48]][post]:chipPosts?chipPosts[post]:device.kind==='analogSwitch'?[[x,32],[x+64,32],[x+32,48]][post]:device.kind==='analogSpdtSwitch'?[[x,32],[x+64,16],[x+64,48],[x+32,16]][post]:transformer?[[x,32],[x+64,32],[x,64],[x+64,64]][post]:device.kind==='spdtSwitch'?[[x,32],[x+64,16],[x+64,48]][post]:device.kind==='dpdtSwitch'?[[x,32],[x+64,48],[x+64,16],[x,80],[x+64,96],[x+64,64]][post]:bipolar(device.kind)?[[x,32],[x+64,device.kind==='pnp'?48:16],[x+64,device.kind==='pnp'?16:48]][post]:fet(device.kind)?[[x,32],[x+64,48],[x+64,16]][post]:logic(device.kind)&&three?[[x,48],[x,16],[x+64,32]][post]:device.kind==='opamp'?[[x,16],[x,48],[x+32,32]][post]:pot?[[x,32],[x+64,32],[x+32,0]][post]:[x,32+post*32];
        if(widths[post]===1)terminalConnections.push({componentId:device.id,pinId:pin,offset:connections.length});
        connections.push(`w ${px} ${py} ${hx} ${hy} 0`);
      });
    });
    return {documentId: document.id, ...simulation,
      text: [...records, ...connections].join('\n'), mapping, nets, canonical, diagnostics,
      terminalConnections:terminalConnections.map(c=>({...c,index:records.length+c.offset}))};
  }

  // Revalidate canonical electrical input inside the addressed worker. Rebuild an
  // explicit graph and compare its projection rather than trusting supplied nets.
  function fromProjection(projection, documentId) {
    exactFields(projection, ['devices', 'nets', 'simulation'], 'electrical projection');
    check(Array.isArray(projection.devices) && Array.isArray(projection.nets), 'Expected projection arrays');
    const components = projection.devices.map(device => {
      exactFields(device, ['id', 'kind', 'modelVersion', 'parameters', 'pins'], 'projected device');
      return {id: device.id, kind: device.kind, modelVersion: device.modelVersion, parameters: device.parameters};
    });
    const junctions = [], wires = [];
    projection.nets.forEach((net, i) => {
      exactFields(net, ['key', 'ground', 'terminals'], 'projected net');
      check(typeof net.key === 'string' && typeof net.ground === 'boolean' && Array.isArray(net.terminals), 'Invalid net');
      const junctionId = 'projection-net-' + i;
      junctions.push({id: junctionId});
      net.terminals.forEach((terminal, j) => {
        check(Array.isArray(terminal) && terminal.length === 2 && terminal.every(id), 'Invalid terminal');
        wires.push({id: `projection-wire-${i}-${j}`, from: {kind: 'pin', componentId: terminal[0], pinId: terminal[1]},
          to: {kind: 'junction', junctionId}});
      });
    });
    const compiled = compile({schemaVersion: 1, id: documentId, electrical: {components, junctions, wires}, simulation: projection.simulation});
    check(compiled.canonical === JSON.stringify(projection), 'Projection must match canonical devices, nets and pin assignments');
    return compiled;
  }

  const scopeMeasurements=new Map([['resistance',2],['power',7],['charge',8]]);
  // Counter2Elm and ROMElm expose grouped posts from most to least significant.
  const nativeBusBit=(kind,width,bit)=>kind==='loadCounter'||kind==='rom'?width-1-bit:bit;
  function normalizeSampleChannels(channels=[]) {
    check(Array.isArray(channels)&&channels.length<=32,'Scope supports at most 32 scope channels');
    const seen=new Set();
    const terminal=(ref,allowBit=false)=>{
      const fields=['componentId','pinId'],bit=allowBit?ref?.bit:undefined;
      if(bit!==undefined)fields.push('bit');
      exactFields(ref,fields,'sample terminal');
      check(id(ref.componentId)&&id(ref.pinId),'Invalid sample terminal');
      if(bit!==undefined)check(Number.isInteger(bit)&&bit>=0&&bit<32,'Invalid scope bus bit');
      return {componentId:ref.componentId,pinId:ref.pinId,...(bit===undefined?{}:{bit})};
    };
    return channels.map(channel=>{
      if(scopeMeasurements.has(channel.kind)){
        exactFields(channel,['id','kind','componentId'],'sample channel');
        check(id(channel.id)&&!seen.has(channel.id)&&id(channel.componentId),'Invalid component measurement channel');
        seen.add(channel.id);
        return {id:channel.id,kind:channel.kind,componentId:channel.componentId};
      }
      if(channel.kind==='current'){
        const isBranch=Object.hasOwn(channel,'terminals');
        const isPin=Object.hasOwn(channel,'pinId');
        exactFields(channel,['id','kind',...(isBranch?['terminals']:['componentId',...(isPin?['pinId']:[])]),...(Object.hasOwn(channel,'polarity')?['polarity']:[])],'sample channel');
        const polarity=Object.hasOwn(channel,'polarity')?channel.polarity:1;
        check(id(channel.id)&&!seen.has(channel.id)&&[1,-1].includes(polarity),'Invalid current sample channel');
        if(isBranch)check(Array.isArray(channel.terminals)&&channel.terminals.length<=100000,'Invalid wire current terminals');
        else check(id(channel.componentId)&&(!isPin||id(channel.pinId)),'Invalid terminal current channel');
        seen.add(channel.id);
        return {id:channel.id,kind:'current',...(isBranch?{terminals:channel.terminals.map(ref=>terminal(ref))}:{componentId:channel.componentId,...(isPin?{pinId:channel.pinId}:{})}),...(polarity===-1?{polarity}:{})};
      }
      exactFields(channel,['id','positive','negative'],'sample channel');check(id(channel.id)&&!seen.has(channel.id),'Missing/duplicate sample channel ID');seen.add(channel.id);
      return {id:channel.id,positive:terminal(channel.positive,true),negative:channel.negative===null?null:terminal(channel.negative,true)};
    }).sort((a,b)=>compare(a.id,b.id));
  }
  function createSession(engine) {
    let compiled = null, faulted = false, hasFrame = false, sequence = 0;
    const supportsSolveBudget = engine.supportsSolveBudget === true && typeof engine.stepSampled === 'function';
    function active() {
      if (faulted) fail('ENGINE_FAILURE', 'Engine session faulted; load a valid document to recover');
      if (!compiled) fail('NO_DOCUMENT', 'Load a document first');
    }
    function invoke(action) {
      try { return action(); }
      catch (error) { faulted = true; hasFrame = false; fail('ENGINE_FAILURE', String(error.message || error)); }
    }
    function frame(raw) {
      check(raw && Number.isFinite(raw.time) && raw.time >= 0 && Number.isFinite(raw.timeStep) && raw.timeStep > 0,
        'Invalid engine time');
      const pinVoltages = [], busVoltages = [], componentCurrents = [], componentMeasurements = [];
      const subcircuitPins=new Map(),subcircuitBuses=new Map();
      for (const entry of compiled.mapping) {
        const elm = raw.elements[entry.index];
        check(elm && (entry.sign === null || Number.isFinite(elm.current)), 'Non-finite or missing engine result');
        const scalar = {}, buses = {};
        let post = 0;
        for (const [index,pin] of entry.pins.entries()) {
          const width = entry.widths?.[index] ?? 1;
          if(width===1){
            check(Number.isFinite(elm.voltages[post]), 'Non-finite pin voltage');
            scalar[pin]=elm.voltages[post];
          }else{
            const values=Array.from({length:width},(_,bit)=>elm.voltages[post+nativeBusBit(entry.kind,width,bit)]);
            check(values.every(Number.isFinite), 'Non-finite bus voltage');
            buses[pin]=values;
          }
          post+=width;
        }
        pinVoltages.push([entry.id, scalar]);
        if(Object.keys(buses).length)busVoltages.push([entry.id,buses]);
        const subcircuitPort=entry.kind==='labeledNode'&&Geometry.readSubcircuitPortId(entry.id);
        if(subcircuitPort){
          const [componentId,pin]=subcircuitPort;
          const values=Object.hasOwn(scalar,'in')?subcircuitPins:subcircuitBuses;
          if(!values.has(componentId))values.set(componentId,{});
          values.get(componentId)[pin]=scalar.in??buses.in;
        }
        if (entry.sign !== null) componentCurrents.push([entry.id, entry.sign * elm.current]);
        if(elm.measurements&&outputSpecs[entry.kind]){
          const valid=value=>value===null||typeof value==='boolean'||typeof value==='string'&&value.length<=10000||Number.isFinite(value)||Array.isArray(value)&&value.length<=1000000&&value.every(Number.isFinite);
          check(record(elm.measurements)&&Object.values(elm.measurements).every(valid),'Invalid component measurement');
          componentMeasurements.push([entry.id,structuredClone(elm.measurements)]);
        }
      }
      const pinCurrents={};
      for(const terminal of compiled.terminalConnections||[]) {
        const value=raw.elements[terminal.index]?.current;
        if(Number.isFinite(value))(pinCurrents[terminal.componentId]||={})[terminal.pinId]=-value;
      }
      return {pinCurrents,documentId: compiled.documentId, frameSequence: sequence, time: raw.time, timeStep: raw.timeStep,
        pinVoltages: Object.fromEntries([...pinVoltages,...subcircuitPins]), componentCurrents: Object.fromEntries(componentCurrents),
        ...(busVoltages.length?{busVoltages:Object.fromEntries([...busVoltages,...subcircuitBuses])}:{}),
        diagnostics: structuredClone(compiled.diagnostics),...(componentMeasurements.length?{componentMeasurements:Object.fromEntries(componentMeasurements)}:{}),...(raw.stopRequested?{stopRequested:true}:{})};
    }
    function install(next, keepMemory=false) {
      const settings=next.minTimeStep===undefined?[]:[next.minTimeStep];
      invoke(() => keepMemory&&typeof engine.resetKeepingMemory==='function'?
        engine.resetKeepingMemory(next.text,next.timeStep,...settings):engine.load(next.text,next.timeStep,...settings));
      compiled = next; faulted = false; hasFrame = false; sequence = 0;
      return {documentId: next.documentId, time: 0, timeStep: next.timeStep, frameAvailable: false,
        componentIds: next.mapping.map(entry => entry.id), netCount: next.nets.length,
        diagnostics: structuredClone(next.diagnostics)};
    }
    return {
      ...(typeof engine.updateCircuit==='function'?{updateProjection:(projection,documentId)=>{
        active();const next=fromProjection(projection,documentId);
        check(next.documentId===compiled.documentId,'Live update requires the same document');
        const oldDevices=new Map(JSON.parse(compiled.canonical).devices.map(d=>[d.id,d])),oldEntries=new Map(compiled.mapping.map(e=>[e.id,e])),nextDevices=new Map(JSON.parse(next.canonical).devices.map(d=>[d.id,d]));
        const seenNew=new Set(),seenOld=new Set(),retained=[];
        for(const entry of next.mapping){const old=oldEntries.get(entry.id);if(!old||old.kind!==entry.kind||seenNew.has(entry.index)||seenOld.has(old.index))continue;
          const changed=JSON.stringify(oldDevices.get(entry.id).parameters)!==JSON.stringify(nextDevices.get(entry.id).parameters);
          if(changed&&(['monostable','sequenceGenerator','opampReal','customLogic','busTransceiver','busInput','busSplitter'].includes(entry.kind)||Catalog.memoryChipKind(entry.kind)||Catalog.shiftChipKind(entry.kind)||
            ['instructionDisplay','fullAdder'].includes(entry.kind)&&oldDevices.get(entry.id).parameters.busMode!==nextDevices.get(entry.id).parameters.busMode))continue;
          retained.push([entry.index,old.index,changed]);seenNew.add(entry.index);seenOld.add(old.index);
        }
        const settings=next.minTimeStep===undefined?[]:[next.minTimeStep];
        const raw=invoke(()=>engine.updateCircuit(next.text,next.timeStep,retained,...settings));compiled=next;hasFrame=false;
        return {appliedAtTime:raw.time,frameAvailable:false,retainedComponents:retained.length};
      }}:{}),
      loadDocument: document => install(compile(document)),
      installProjection: (projection, documentId) => install(fromProjection(projection, documentId)),
      readCapture: componentId=>{
        active();const entry=compiled.mapping.find(item=>item.id===componentId&&['dataExport','audioOutput'].includes(item.kind));check(entry,'Expected recorder ID');
        const capture=invoke(()=>engine.readCapture(entry.index));check(record(capture)&&Array.isArray(capture.values)&&capture.values.length<=1000000&&capture.values.every(Number.isFinite)&&Number.isFinite(capture.timeStep)&&capture.timeStep>0&&Number.isFinite(capture.startTime),'Invalid capture');
        if(Object.hasOwn(capture,'times'))check(Array.isArray(capture.times)&&capture.times.length===capture.values.length&&
          capture.times.every((time,i)=>Number.isFinite(time)&&time>=0&&(i===0||time>capture.times[i-1])),'Invalid capture timestamps');
        return {...structuredClone(capture),componentId};
      },
      setVariableVoltage:(componentId,voltage,{smooth = false}={})=>{
        active();const entry=compiled.mapping.find(item=>item.id===componentId&&item.kind==='variableVoltage');check(entry&&Number.isFinite(voltage),'Expected variable source ID and finite voltage');
        const projection=JSON.parse(compiled.canonical),p=projection.devices.find(item=>item.id===componentId).parameters;
        check(voltage>=Math.min(p.minVoltage,p.maxVoltage)&&voltage<=Math.max(p.minVoltage,p.maxVoltage),'Voltage outside source range');
        const voltageRamp=smooth&&engine.supportsVoltageRamp===true&&p.voltage!==voltage
          ? {index:entry.index,fromVoltage:p.voltage}
          : null;
        const raw=invoke(()=>engine.setVariableVoltage(entry.index,voltage,true));
        p.voltage=voltage;compiled={...compiled,canonical:JSON.stringify(projection),text:null};hasFrame=false;
        return {appliedAtTime:raw.time,frameAvailable:false,...(voltageRamp?{voltageRamp}:{})};
      },
      ...(typeof engine.setPotPosition==='function'?{setPotPosition:(componentId,position)=>{
        active();
        const entry=compiled.mapping.find(item=>item.id===componentId&&item.kind==='potentiometer');
        check(entry&&typeof position==='number'&&position>=0&&position<=1,'Expected potentiometer ID and wiper position between 0 and 1');
        const projection=JSON.parse(compiled.canonical),p=projection.devices.find(item=>item.id===componentId).parameters;
        const changesTopology=p.position!==position&&(p.position===0||p.position===1||position===0||position===1);
        p.position=position;
        const next=changesTopology?fromProjection(projection,compiled.documentId):{...compiled,canonical:JSON.stringify(projection),text:null};
        const appliedAtTime=invoke(()=>engine.setPotPosition(entry.index,position));
        compiled=next;hasFrame=false;
        return {appliedAtTime,frameAvailable:false};
      }}:{}),
      ...(typeof engine.setSourceFrequency==='function' ? {setSourceFrequency:(componentId,frequency)=>{
        active();
        const entry=compiled.mapping.find(item=>item.id===componentId&&
          (item.kind==='voltageSource'||item.kind==='voltageRail'));
        check(entry&&Number.isFinite(frequency)&&frequency>0&&Number.isFinite(2*Math.PI*frequency),
          'Expected periodic voltage source ID and positive frequency');
        const projection=JSON.parse(compiled.canonical);
        const waveform=projection.devices.find(item=>item.id===componentId).parameters.waveform;
        check(waveform.kind!=='dc','Expected a periodic voltage source');
        const appliedAtTime=invoke(()=>engine.setSourceFrequency(entry.index,frequency));
        waveform.frequency=frequency;
        // Pins, nets and solver indices are unchanged. Rebuild the text only if needed for reset.
        compiled={...compiled,canonical:JSON.stringify(projection),text:null};
        hasFrame=false;
        return {appliedAtTime,frameAvailable:false};
      }} : {}),
      setContact: (componentId, field, value) => {
        active();const entry=compiled.mapping.find(item=>item.id===componentId);
        const fields={pushSwitch:'normallyClosed',spdtSwitch:'position',dpdtSwitch:'position',mbbSwitch:'position',crossSwitch:'position',logicInput:'state'};
        check(entry&&fields[entry.kind]===field,'Expected switch/input state field');
        const projection=JSON.parse(compiled.canonical);projection.devices.find(d=>d.id===componentId).parameters[field]=value;
        const next=fromProjection(projection,compiled.documentId),position=entry.kind==='pushSwitch'?(value?0:1):value;
        const raw=invoke(()=>engine.setContact(entry.index,position));compiled=next;hasFrame=false;
        return {appliedAtTime:raw.time,frameAvailable:false};
      },
      setSwitch: (componentId, closed) => {
        active();
        const entry = compiled.mapping.find(item => item.id === componentId && item.kind === 'switch');
        check(entry && typeof closed === 'boolean', 'Expected switch ID and boolean closed state');
        const projection = JSON.parse(compiled.canonical);
        projection.devices.find(device => device.id === componentId).parameters.closed = closed;
        const next = fromProjection(projection, compiled.documentId);
        const raw = invoke(() => engine.setSwitch(entry.index, closed));
        compiled = next; hasFrame = false;
        return {appliedAtTime: raw.time, frameAvailable: false};
      },
      supportsSolveBudget,
      step: (count, channels, voltageRamp, budgetMs) => {
        active();
        check(Number.isInteger(count) && count >= 1 && count <= 10000, 'Step count must be 1–10000');
        check(budgetMs === undefined || (supportsSolveBudget && !voltageRamp && Number.isFinite(budgetMs) && budgetMs > 0),
          'Invalid solve time budget');
        const normalized=normalizeSampleChannels(channels);
        const locate=ref=>{
          if(ref===null)return null;
          const entry=compiled.mapping.find(item=>item.id===ref.componentId),pin=entry?.pins.indexOf(ref.pinId);
          check(entry&&pin>=0,'Unknown scope component/pin');
          const width=entry.widths?.[pin]??1;
          if(ref.bit===undefined)check(width===1,'Scope voltage on a grouped pin needs a bit number.');
          else check(width>1&&ref.bit<width,'Scope bus bit is unavailable on this pin.');
          const start=entry.widths?entry.widths.slice(0,pin).reduce((sum,width)=>sum+width,0):pin;
          const post=start+(ref.bit===undefined?0:nativeBusBit(entry.kind,width,ref.bit));
          return {index:entry.index,post};
        };
        // Validate every channel before advancing the solver. Only one batch crosses
        // the worker boundary; no display-frame downsampling hides intermediate peaks.
        let terminalIndices;
        const terminalIndex=ref=>{
          terminalIndices??=new Map(compiled.terminalConnections.map(ref=>[JSON.stringify([ref.componentId,ref.pinId]),ref.index]));
          const index=terminalIndices.get(JSON.stringify([ref.componentId,ref.pinId]));
          check(index!==undefined,'Current unavailable for scope terminal');
          return index;
        };
        const targets=normalized.map(channel=>{
          if(scopeMeasurements.has(channel.kind)){
            const entry=compiled.mapping.find(item=>item.id===channel.componentId);
            check(entry&&typeof engine.stepSampled==='function','Measurement unavailable for scope component');
            return {measurement:entry.index,value:scopeMeasurements.get(channel.kind)};
          }
          if(channel.kind==='current'){
            const sign=channel.polarity??1;
            if(channel.terminals)return {currents:channel.terminals.map(terminalIndex),sign};
            if(channel.pinId)return {current:terminalIndex(channel),sign:-sign};
            const entry=compiled.mapping.find(item=>item.id===channel.componentId);
            check(entry&&entry.sign!==null,'Current unavailable for scope component');
            return {current:entry.index,sign:entry.sign*sign};
          }
          return {positive:locate(channel.positive),negative:locate(channel.negative)};
        });
        return invoke(() => {
          if(!normalized.length&&!voltageRamp&&!budgetMs){const raw=engine.step(count);sequence++;hasFrame=true;return frame(raw);}
          let raw,times,values,stepsCompleted;
          if(typeof engine.stepSampled==='function') {
            ({raw,times,values,stepsCompleted}=engine.stepSampled(count,targets,voltageRamp,budgetMs));
            if(!normalized.length){
              sequence++;hasFrame=true;
              return {...frame(raw), ...(budgetMs ? {stepsCompleted} : {})};
            }
            times=Array.from(times);values=Array.from(values,samples=>Array.from(samples));
          } else {
            times=[];values=normalized.map(()=>[]);
            const voltage=ref=>ref===null?0:raw.elements[ref.index]?.voltages[ref.post];
            for(let i=0;i<count;i++){
              raw=engine.step(1);
              check(Number.isFinite(raw.time)&&Number.isFinite(raw.timeStep)&&raw.timeStep>0,'Invalid scope sample time');
              times.push(Math.max(0,raw.time-raw.timeStep));
              targets.forEach((target,j)=>{
                const value=target.currents?target.sign*target.currents.reduce((sum,index)=>sum+raw.elements[index].current,0)
                  :target.current!==undefined?target.sign*raw.elements[target.current].current:voltage(target.positive)-voltage(target.negative);
                check(Number.isFinite(value),'Invalid scope sample');values[j].push(value);
              });
              if(raw.stopRequested)break;
            }
          }
          sequence++;hasFrame=true;
          return {...frame(raw), ...(budgetMs ? {stepsCompleted} : {}),
            sampleBatch:{channels:normalized,times,values:Object.fromEntries(normalized.map((channel,i)=>[channel.id,values[i]]))}};
        });
      },
      snapshot: () => { active(); if (!hasFrame) fail('NO_FRAME', 'Advance simulation before reading results');
        return invoke(() => frame(engine.snapshot())); },
      reset: () => {
        active();
        return install(compiled.text===null?fromProjection(JSON.parse(compiled.canonical),compiled.documentId):compiled,compiled.mapping.some(entry=>entry.kind==='sram'));
      }
    };
  }
  const api=Object.freeze({outputSpecs, graphic, compile, validateBusWidths, fromProjection, createSession, normalizeSampleChannels});
  registry.adapter=api;
  if(typeof module==='object'&&module.exports)module.exports=api;
})();
