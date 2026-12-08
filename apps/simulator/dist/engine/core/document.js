'use strict';
// Portable computation module: no DOM, renderer, storage or worker construction.
(() => {
  const registry=globalThis.CircuitCoreModules ||= {};
  const Catalog=typeof module==='object'&&module.exports?require('./catalog.js'):registry.catalog;
  const Geometry=typeof module==='object'&&module.exports?require('./geometry.js'):registry.geometry;
  const {definitions,outputSpecs,validateOutput,validWaveform,subcircuitParameters}=Catalog;
  const portFields=['label','side','position','width','terminal','marking'];
  function sameSubcircuitTerminals(a,b){
    return a.ports.length===b.ports.length&&a.ports.every((port,i)=>port.terminal===b.ports[i].terminal&&port.width===b.ports[i].width);
  }
  function sameSubcircuitInterface(a,b){
    return a.columns===b.columns&&a.rows===b.rows&&Array.isArray(a.ports)&&a.ports.length===b.ports.length&&
      a.ports.every((port,i)=>port&&portFields.every(field=>port[field]===b.ports[i][field]));
  }
  function subcircuitLink(model,highVoltage){
    const {columns,rows,ports,circuit,showName}=model.parameters;
    return {modelId:model.id,columns,rows,ports,name:circuit.title,...(showName===undefined?{}:{showName}),...(highVoltage===undefined?{}:{highVoltage})};
  }
  function validateSimulation(settings){
    if(!settings||typeof settings!=='object'||Array.isArray(settings)||Object.keys(settings).some(key=>!['timeStep','minTimeStep'].includes(key))||
      !Number.isFinite(settings.timeStep)||settings.timeStep<=0)throw new Error('Expected a positive finite timestep');
    if(Object.hasOwn(settings,'minTimeStep')&&(!Number.isFinite(settings.minTimeStep)||settings.minTimeStep<=0||settings.minTimeStep>settings.timeStep))
      throw new Error('Minimum timestep must be positive and no greater than the maximum timestep');
    return {timeStep:settings.timeStep,...(Object.hasOwn(settings,'minTimeStep')?{minTimeStep:settings.minTimeStep}:{})};
  }
  function validate(document, depth=0) {
    const assert = (ok, message) => { if (!ok) throw new Error(message); };
    assert(document?.schemaVersion === 1 && typeof document.id === 'string' && document.id.length > 0 && typeof document.title === 'string', 'Expected a version 1 circuit document');
    validateSimulation(document.simulation);
    assert(depth<=16,'Subcircuit nesting exceeds 16 levels');
    const e = document.electrical, l = document.layout;
    assert(e && l && Array.isArray(e.components) && Array.isArray(e.junctions) && Array.isArray(e.wires), 'Missing circuit graph or layout');
    for (const map of [l.components, l.junctions, l.wires]) assert(map && typeof map === 'object' && !Array.isArray(map), 'Missing layout maps');
    const ids = items => { const set = new Set(); for (const item of items) { assert(item && typeof item.id === 'string' && item.id && !set.has(item.id), 'Missing or duplicate ID'); set.add(item.id); } return set; };
    Catalog.validateSharedDiodeModels(e.components);
    Catalog.validateSharedTransistorModels(e.components);
    const components = ids(e.components), junctions = ids(e.junctions), wireIds=ids(e.wires);
    const models=new Map();
    if(document.subcircuitModels!==undefined){
      assert(Array.isArray(document.subcircuitModels),'Invalid subcircuit model library');
      ids(document.subcircuitModels);
      for(const model of document.subcircuitModels){
        validateSubcircuit(model.parameters);
        models.set(model.id,model);
      }
    }
    function validateSubcircuit(v,instance=false){
      assert(v&&Object.keys(v).every(key=>['columns','rows','ports','circuit','showName'].includes(key)||instance&&key==='highVoltage')&&
        (!Object.hasOwn(v,'showName')||typeof v.showName==='boolean')&&[v.columns,v.rows].every(size=>Number.isInteger(size)&&size>=1&&size<=32)&&
        Array.isArray(v.ports)&&v.ports.length<=2*(v.columns+v.rows),'Invalid subcircuit layout or terminal list');
      validate(v.circuit,depth+1);
      const terminals=new Set(),positions=new Set();
      const childWidths=Geometry.busConnections(v.circuit).widths;
      for(const port of v.ports){
        assert(port&&typeof port.label==='string'&&port.label.trim()&&port.label.length<=80&&Number.isInteger(port.side)&&port.side>=0&&port.side<=3&&
          Number.isInteger(port.position)&&port.position>=0&&port.position<(port.side<2?v.columns:v.rows)&&
          Number.isInteger(port.width)&&port.width>=1&&port.width<=32&&
          (port.marking===undefined||['none','clock','bubble','overbar'].includes(port.marking)),'Invalid subcircuit terminal');
        const position=`${port.side}:${port.position}`;
        assert(!positions.has(position),`Terminal ${port.label} overlaps another pin on that side`);
        assert(!terminals.has(port.terminal)&&v.circuit.electrical.components.some(item=>item.id===port.terminal&&item.kind==='labeledNode'),
          `Missing or duplicate subcircuit terminal ${port.label}`);
        positions.add(position);
        terminals.add(port.terminal);
        const ref={kind:'pin',componentId:port.terminal,pinId:'in'};
        assert((childWidths.get(Geometry.referenceKey(ref))??1)===port.width,`Incorrect width on subcircuit terminal ${port.label}`);
      }
    }
    if(l.propertySliders!==undefined){
      assert(Array.isArray(l.propertySliders)&&l.propertySliders.length<=1000,'Invalid property sliders');
      ids(l.propertySliders);
      const validTarget=target=>target&&components.has(target.componentId)&&typeof target.field==='string'&&/^[a-z][\w]*(?:\.[a-z][\w]*)*$/i.test(target.field)&&
        Number.isFinite(target.min)&&Number.isFinite(target.max-target.min)&&target.max!==target.min&&Number.isFinite(target.step)&&target.step>=0&&
        (target.logarithmic===undefined||target.logarithmic===false||target.logarithmic===true&&Math.min(target.min,target.max)>0);
      for(const slider of l.propertySliders){
        assert(validTarget(slider)&&(slider.max>slider.min||slider.linked)&&slider.step>0&&typeof slider.label==='string'&&slider.label.length<=200,'Invalid property slider');
        if(slider.linked!==undefined){
          const group=slider.linked;
          assert(group&&Number.isFinite(group.step)&&group.step>=0&&Array.isArray(group.targets)&&group.targets.length<=1000&&
            (group.position===undefined||Number.isInteger(group.position)&&group.position>=0&&group.position<=100),'Invalid shared property slider');
          const key=target=>JSON.stringify([target.componentId,target.field]);
          const seen=new Set([key(slider)]);
          for(const target of group.targets){
            assert(validTarget(target)&&!seen.has(key(target)),'Invalid shared slider target');
            seen.add(key(target));
          }
        }
      }
    }
    const point = p => p && Number.isFinite(p.x) && Number.isFinite(p.y);
    if(l.drawings!==undefined){
      assert(Array.isArray(l.drawings)&&l.drawings.length<=10000,'Invalid sheet drawings');ids(l.drawings);
      const color=value=>value==='none'||value==='currentColor'||typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value);
      for(const d of l.drawings){
        const counts={line:2,box:4,ellipse:3,text:1};
        assert(['line','box','ellipse','polygon','text'].includes(d.kind)&&Array.isArray(d.points)&&d.points.every(point)&&(d.kind==='polygon'?d.points.length>=3&&d.points.length<=1000:d.points.length===counts[d.kind]),'Invalid drawing geometry');
        assert(color(d.stroke)&&color(d.fill)&&Number.isFinite(d.strokeWidth)&&d.strokeWidth>=0&&d.strokeWidth<=50&&['solid','dashed','dotted'].includes(d.strokeStyle),'Invalid drawing style');
        assert(d.rotation===undefined||Number.isFinite(d.rotation),'Invalid drawing rotation');
        if(d.kind==='text')assert(typeof d.text==='string'&&d.text.length<=4096&&Number.isFinite(d.fontSize)&&d.fontSize>=8&&d.fontSize<=300&&(d.overline===undefined||typeof d.overline==='boolean'),'Invalid drawing text');
      }
    }
    for (const c of e.components) {
      assert(Object.hasOwn(definitions, c.kind) && c.modelVersion === 1, 'Unsupported editor component model');
      const p = l.components?.[c.id]; assert(point(p) && [0, 90, 180, 270].includes(p.rotation) && typeof p.mirror === 'boolean', 'Invalid component pose');
      assert((!Object.hasOwn(c, 'reference') || typeof c.reference === 'string') && c.parameters && typeof c.parameters === 'object', 'Invalid component reference or parameters');
      const v = c.parameters;
      if(c.kind==='subcircuit'){
        assert(v.highVoltage===undefined||Number.isFinite(v.highVoltage)&&v.highVoltage>0,'Invalid subcircuit logic voltage');
        if(!Object.hasOwn(v,'modelId'))validateSubcircuit(v,true);
        else{
          const model=models.get(v.modelId);
          assert(model,'Missing subcircuit model '+v.modelId);
          const link=subcircuitLink(model,v.highVoltage);
          assert(Object.keys(v).every(key=>Object.hasOwn(link,key))&&v.name===link.name&&v.showName===link.showName&&sameSubcircuitInterface(v,link),
            'Subcircuit instance terminals must match its model');
        }
      }
      if (c.kind === 'resistor') assert(Number.isFinite(v.resistance) && v.resistance > 0, 'Resistance must be positive');
      if (['npn', 'pnp'].includes(c.kind)) assert(Number.isFinite(v.beta) && v.beta > 0, 'Transistor beta must be positive');
      if(Catalog.mosfetKind(c.kind)) Catalog.validateMosfetParameters(v);
      if (['nmos', 'pmos', 'njfet', 'pjfet'].includes(c.kind)) assert(Number.isFinite(v.threshold) && Number.isFinite(v.beta) && v.beta > 0, 'Invalid FET parameters');
      if (Catalog.gateKind(c.kind)) Catalog.validateGateParameters(v);
      if (['andGate', 'nandGate', 'orGate', 'norGate', 'xorGate', 'xnorGate', 'inverter'].includes(c.kind)) assert(Number.isFinite(v.highVoltage) && v.highVoltage > 0 && (c.kind !== 'inverter' || Number.isFinite(v.slewRate) && v.slewRate > 0), 'Invalid logic level or slew rate');
      if(outputSpecs[c.kind])validateOutput(c,document.simulation?.timeStep);
      if(Catalog.switchKind(c.kind)) Catalog.validateSwitchParameters(c.kind,v);
      if(c.kind==='pushSwitch')assert(typeof v.normallyClosed==='boolean','Invalid push-switch rest state');
      if(c.kind==='mbbSwitch')assert(Number.isInteger(v.position)&&v.position>=0&&v.position<=3,'Invalid MBB position');
      if(c.kind==='transmissionLine')assert(Number.isFinite(v.delay)&&v.delay>0&&Number.isFinite(v.impedance)&&v.impedance>0&&Number.isFinite(1/v.impedance),'Invalid transmission line');
      if(c.kind==='customTransformer')assert(Number.isFinite(v.inductance)&&v.inductance>0&&Number.isFinite(v.coupling)&&v.coupling>0&&v.coupling<1&&[v.turns1,v.turns2,v.turns3].every(n=>Number.isFinite(n)&&n!==0)&&['backwardEuler','trapezoidal'].includes(v.integration),'Invalid custom transformer');
      if (['transformer','tappedTransformer'].includes(c.kind)) assert(Number.isFinite(v.inductance) && v.inductance > 0 && Number.isFinite(v.ratio) && v.ratio > 0 && Number.isFinite(v.coupling) && v.coupling > 0 && v.coupling < 1 && ['backwardEuler', 'trapezoidal'].includes(v.integration), 'Transformer needs positive inductance/ratio and coupling strictly between 0 and 1');
      if (c.kind === 'inductor') assert(Number.isFinite(v.inductance) && v.inductance > 0 && Number.isFinite(v.initialCurrent) && ['backwardEuler', 'trapezoidal'].includes(v.integration), 'Invalid inductor parameters');
      if (c.kind === 'currentSource') assert(Number.isFinite(v.current) && Number.isFinite(v.maxVoltage) && v.maxVoltage >= 0, 'Invalid current source parameters');
      if(c.kind==='transformer')assert(v.reverseSecondary===undefined||typeof v.reverseSecondary==='boolean','Invalid transformer secondary orientation');
      if(['inductor','transformer'].includes(c.kind)&&Object.hasOwn(v,'saturationCurrent')){
        const current=v.saturationCurrent,secondary=c.kind==='transformer'?current*v.ratio:current;
        assert(Number.isFinite(current)&&current>=0&&(current===0||Number.isFinite(1/current)&&Number.isFinite(secondary)&&Number.isFinite(1/secondary)),'Invalid saturation current');
      }
      if (c.kind === 'potentiometer') {
        assert(Number.isFinite(v.resistance) && v.resistance > 0 && Number.isFinite(v.position) && v.position >= 0 && v.position <= 1, 'Potentiometer position must be between 0 and 1');
        assert(!Object.hasOwn(v, 'label') || typeof v.label === 'string', 'Potentiometer slider label must be text');
        assert(!Object.hasOwn(v, 'showValues') || typeof v.showValues === 'boolean', 'Invalid potentiometer show values setting');
      }
      if (c.kind === 'analogSwitch' || c.kind === 'analogSpdtSwitch') assert([v.onResistance, v.offResistance].every(r => Number.isFinite(r) && r > 0 && Number.isFinite(1 / r)) && Number.isFinite(v.threshold) && typeof v.inverted === 'boolean' && typeof v.pulldown === 'boolean', 'Invalid analog switch parameters');
      if (c.kind === 'output') assert(typeof v.showVoltage === 'boolean', 'Invalid output marker');
      if (c.kind === 'logicOutput') assert(Number.isFinite(v.threshold) && ['logic', 'numeric', 'ternary'].includes(v.mode) && typeof v.pulldown === 'boolean', 'Invalid logic output parameters');
      if (c.kind === 'logicInput') assert(['logic', 'numeric', 'ternary'].includes(v.mode) && Number.isInteger(v.state) && v.state >= 0 && v.state <= (v.mode === 'ternary' ? 2 : 1) && Number.isFinite(v.highVoltage) && Number.isFinite(v.lowVoltage) && Number.isFinite(v.highVoltage - v.lowVoltage) && (v.momentary===undefined||typeof v.momentary==='boolean'), 'Invalid logic input state or voltage');
      if(Catalog.discreteChipKind(c.kind))Catalog.validateDiscreteChip(c.kind,v);
      if(Catalog.counterKind(c.kind))Catalog.validateCounterParameters(c.kind,v);
      if(['latch','halfAdder','fullAdder'].includes(c.kind))assert(Number.isFinite(v.highVoltage)&&v.highVoltage>0,'Invalid chip logic voltage');
      if(c.kind==='latch')assert(Number.isInteger(v.initialValue)&&v.initialValue>=0&&v.initialValue<=15,'Initial value must be 0 to 15');
      if(c.kind==='latch')assert(typeof v.edgeTriggered==='boolean','Invalid latch mode');
      if (Catalog.flipFlopKind(c.kind)) Catalog.flipFlopParameters(c.kind,v);
      if (c.kind === 'polarizedCapacitor') assert(Number.isFinite(v.maxReverseVoltage) && v.maxReverseVoltage >= 0, 'Maximum reverse voltage must be nonnegative');
      if (['capacitor', 'polarizedCapacitor'].includes(c.kind)) assert(Number.isFinite(v.capacitance) && v.capacitance > 0 && Number.isFinite(v.initialVoltage) && ['backwardEuler', 'trapezoidal'].includes(v.integration) && (!Object.hasOwn(v,'seriesResistance') || Number.isFinite(v.seriesResistance) && v.seriesResistance>=0 && (v.seriesResistance===0 || Number.isFinite(1/v.seriesResistance))), 'Invalid capacitor parameters');
      if (c.kind === 'voltageSource' || c.kind === 'voltageRail') assert(validWaveform(v.waveform), 'Expected finite source values, nonnegative sine amplitude, positive AC frequency and duty cycle between 0 and 100%.');
      if (c.kind === 'opamp') assert(Number.isFinite(v.gain) && v.gain > 0 && Number.isFinite(v.minOutput) && Number.isFinite(v.maxOutput) && v.minOutput < v.maxOutput && Number.isFinite(v.maxOutput - v.minOutput), 'Invalid op-amp gain or output limits');
      if (c.kind === 'switch') assert(typeof v.closed === 'boolean', 'Invalid switch state');
    }
    for (const j of e.junctions) assert(point(l.junctions?.[j.id]), 'Missing junction position');
    const endpoint = ref => {
      if (ref?.kind === 'junction') return junctions.has(ref.junctionId);
      if (ref?.kind !== 'pin' || !components.has(ref.componentId)) return false;
      const c = e.components.find(c => c.id === ref.componentId);
      return Object.hasOwn(Catalog.componentPins(c), ref.pinId);
    };
    for (const w of e.wires) assert(endpoint(w.from) && endpoint(w.to) && Array.isArray(l.wires?.[w.id]?.bends) && l.wires[w.id].bends.every(point), 'Invalid wire endpoint or route');
    const busConnections=Geometry.busConnections(document);
    assert(!busConnections.conflicts.length,'Incompatible bus widths on connected pins');
    for(const route of Object.values(l.wires))for(const field of ['showVoltage','showCurrent','showBusValue','showBusHex'])assert(route[field]===undefined||typeof route[field]==='boolean','Invalid wire display setting');
    assert(Array.isArray(document.probes), 'Invalid probes');
    const probeIds = ids(document.probes);
    const markerIds = new Set(document.probes.filter(p => p.scope === false).map(p => p.id));
    for (const p of document.probes) {
      if(p.busBit!==undefined){
        const {wireId,bit}=p.busBit??{};
        // Keep unavailable traces in the document so undo can restore them.
        assert(p.kind==='voltage'&&typeof wireId==='string'&&wireId.length>0&&Number.isInteger(bit)&&bit>=0&&bit<32&&
          ['positive','negative','reference','componentId','pinId','wireId','sourceProbeId','scope','hierarchy'].every(field=>p[field]===undefined)&&
          !Object.hasOwn(l.probes??{},p.id),'Invalid bus bit probe');
      }else if(p.hierarchy!==undefined){
        const {path,sheetId,target}=p.hierarchy??{};
        const validId=id=>typeof id==='string'&&id.length>0;
        assert(Array.isArray(path)&&path.length>0&&path.length<=16&&Array.from(path).every(validId),'Invalid scope instance path');
        assert(validId(sheetId),'Invalid scope sheet ID');
        const pin=target?.kind==='pin'&&validId(target.componentId)&&validId(target.pinId);
        const net=target?.kind==='junction'&&validId(target.junctionId)||target?.kind==='wire'&&validId(target.wireId);
        // The target may disappear during an edit. Keep its identity so the scope
        // can report the missing signal and undo can restore it.
        assert((p.kind==='voltage'&&(pin||net)||p.kind==='current'&&pin)&&
          ['positive','negative','reference','componentId','pinId','wireId','sourceProbeId','scope'].every(field=>p[field]===undefined)&&
          !Object.hasOwn(l.probes??{},p.id),'Invalid hierarchical probe target');
      }else if(p.kind==='voltage')assert(endpoint(p.positive)&&(p.reference==='ground'||endpoint(p.negative)),'Invalid probe target');
      else if(p.kind==='current'&&p.wireId!==undefined)assert(wireIds.has(p.wireId)&&p.componentId===undefined&&p.pinId===undefined,'Invalid wire current target');
      else if(p.kind==='current'&&p.pinId!==undefined)assert(endpoint({kind:'pin',componentId:p.componentId,pinId:p.pinId}),'Invalid terminal current target');
      else assert(['current','power','resistance','charge'].includes(p.kind)&&components.has(p.componentId),'Invalid probe target');
    }
    for (const p of document.probes) {
      if(p.kind==='voltage')assert(![p.positive,p.negative].some(ref=>ref&&busConnections.widths.has(Geometry.referenceKey(ref))), 'Use a bus bit trace to probe a grouped wire');
      assert(p.scope === undefined || p.scope === false && p.kind === 'voltage' && l.probes && Object.hasOwn(l.probes, p.id), 'Invalid probe scope setting');
      assert(p.sourceProbeId === undefined || p.kind === 'voltage' && p.scope !== false && markerIds.has(p.sourceProbeId), 'Invalid trace probe source');
      assert(p.color === undefined || typeof p.color === 'string' && p.color.length > 0 && p.color.length <= 200, 'Invalid trace colour');
      assert(p.scale === undefined || Number.isFinite(p.scale) && p.scale > 0, 'Invalid trace vertical scale');
      assert(p.offset === undefined || Number.isFinite(p.offset) && Math.abs(p.offset) <= 8, 'Invalid trace vertical position');
      assert(p.coupling === undefined || ['dc','ac'].includes(p.coupling), 'Invalid trace coupling');
      assert(p.showRms === undefined || typeof p.showRms === 'boolean', 'Invalid trace RMS display setting');
      assert(p.polarity === undefined || p.kind === 'current' && [1,-1].includes(p.polarity), 'Invalid trace current polarity');
    }
    if (l.scopes !== undefined) {
      const scopes = l.scopes, record = value => value && typeof value === 'object' && !Array.isArray(value);
      assert(record(scopes) && scopes.version === 1 && typeof scopes.open === 'boolean' && Number.isFinite(scopes.height) && scopes.height > 0 && scopes.height <= 10000, 'Invalid scope workspace');
      for (const map of [scopes.assignments, scopes.activeTraces]) {
        assert(record(map) && Object.keys(map).length <= 10000, 'Invalid scope trace mapping');
        for (const [key,value] of Object.entries(map)) assert(key.length > 0 && typeof value === 'string' && value.length > 0, 'Invalid scope trace mapping');
      }
      if (scopes.dock != null) {
        let count = 0; const seen = new Set();
        function dock(node, depth) {
          assert(record(node) && depth <= 64 && ++count <= 2048, 'Invalid scope dock tree');
          if (node.type === 'scope') { assert(typeof node.id === 'string' && node.id.length > 0 && !seen.has(node.id), 'Invalid/duplicate dock scope'); seen.add(node.id); }
          else { assert(node.type === 'split' && ['horizontal','vertical'].includes(node.axis) && Number.isFinite(node.ratio) && node.ratio > 0 && node.ratio < 1, 'Invalid scope split'); dock(node.first, depth+1); dock(node.second, depth+1); }
        }
        dock(scopes.dock, 0);
      }
      assert(record(scopes.panes) && Object.keys(scopes.panes).length <= 10000, 'Invalid scope panes');
      for (const [id,pane] of Object.entries(scopes.panes)) {
        assert(id.length > 0 && record(pane) && ['docked','floating','sheet'].includes(pane.mode), 'Invalid scope pane mode');
        assert(point(pane) && [pane.width,pane.height,pane.weight,pane.timeDivision].every(n => Number.isFinite(n) && n > 0) && pane.timeDivision <= 60, 'Invalid scope pane geometry or scale');
        if (pane.trigger !== undefined) {
          const t = pane.trigger;
          assert(record(t) && ['off','auto','normal'].includes(t.mode) && ['rising','falling'].includes(t.edge) && Number.isFinite(t.level) && (t.source === undefined || typeof t.source === 'string'), 'Invalid scope trigger');
        }
        if (pane.plot2d !== undefined) {
          const plot=pane.plot2d;
          const trace=value=>typeof value==='string'&&value.length>0;
          assert(record(plot)&&['xy','iv'].includes(plot.mode)&&trace(plot.x)&&trace(plot.y), 'Invalid two-dimensional scope axes');
          for(const key of ['brightness','red','green','blue'])
            assert(plot[key]===undefined||trace(plot[key]), 'Invalid two-dimensional scope modulation');
          assert(plot.trailSeconds===undefined||Number.isFinite(plot.trailSeconds)&&plot.trailSeconds>0, 'Invalid scope trail duration');
        }
        if(pane.spectrum!==undefined){
          const spectrum=pane.spectrum;
          assert(record(spectrum)&&typeof spectrum.enabled==='boolean'&&[spectrum.log,spectrum.phase].every(value=>value===undefined||typeof value==='boolean'),'Invalid scope spectrum settings');
        }
        if(pane.display!==undefined){
          const display=pane.display;
          const options=['maximum','minimum','peakToPeak','average','dutyCycle','frequency','scales','source','fitRange'];
          assert(record(display)&&options.every(key=>display[key]===undefined||typeof display[key]==='boolean'),'Invalid scope display options');
          assert(display.divisions===undefined||Number.isInteger(display.divisions)&&display.divisions>=1&&display.divisions<=40,'Invalid scope vertical divisions');
        }
        assert(pane.order === undefined || Number.isSafeInteger(pane.order) && pane.order >= 0, 'Invalid scope order');
        assert(pane.sheetScale === undefined || Number.isFinite(pane.sheetScale) && pane.sheetScale > 0, 'Invalid scope sheet reference scale');
        assert(pane.hideUi === undefined || typeof pane.hideUi === 'boolean', 'Invalid scope UI visibility');
      }
    }
    if (l.probes) {
      assert(typeof l.probes === 'object' && !Array.isArray(l.probes), 'Invalid probe layout');
      for (const [id, pose] of Object.entries(l.probes)) {
        assert(probeIds.has(id) && point(pose), 'Invalid probe layout');
        assert(pose.decimals === undefined || Number.isInteger(pose.decimals) && pose.decimals >= 0 && pose.decimals <= 6, 'Invalid probe decimal places');
        assert(pose.showLabel === undefined || typeof pose.showLabel === 'boolean', 'Invalid probe label visibility');
      }
    }
    return document;
  }
  function empty() {
    return {
      schemaVersion: 1, id: crypto.randomUUID(), title: 'Untitled circuit', electrical: { components: [], junctions: [], wires: [] },
      layout: { components: {}, junctions: {}, wires: {} }, probes: [], simulation: { timeStep: 5e-6 }
    };
  }
  const api=Object.freeze({validate,validateSimulation,empty,subcircuitLink,subcircuitParameters,sameSubcircuitInterface,sameSubcircuitTerminals});

  registry.document=api;
  if(typeof module==='object'&&module.exports)module.exports=api;
})();
