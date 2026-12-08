'use strict';
// Import coordinate-based CircuitJS text into the explicit Wires graph.
(() => {
  const registry=globalThis.CircuitCoreModules ||= {};
  const common=typeof module==='object'&&module.exports;
  const Catalog=common?require('./catalog.js'):registry.catalog;
  const Document=common?require('./document.js'):registry.document;
  const Geometry=common?require('./geometry.js'):registry.geometry;
  const XML=common?require('./falstad-xml.js'):registry.falstad_xml;
  const Scopes=common?require('./falstad-scopes.js'):registry.falstad_scopes;
  const Presets=common?require('./falstad-presets.js'):registry.falstad_presets;
  const types={
    r:'resistor',c:'capacitor',l:'inductor',v:'voltageSource',R:'voltageRail',g:'ground',
    i:'currentSource',s:'switch',O:'output',L:'logicInput',M:'logicOutput',d:'diode',z:'zener','162':'led',
    a:'opamp',S:'spdtSwitch',t:'npn',f:'nmos',j:'njfet',p:'voltmeter',I:'inverter',n:'noiseSource',A:'antennaSource',T:'transformer',m:'memristor',
    '150':'andGate','151':'nandGate','152':'orGate','153':'norGate','154':'xorGate','431':'xnorGate',
    '155':'dFlipFlop','156':'jkFlipFlop','193':'tFlipFlop','165':'timer555','168':'latch',
    Gyrator:'gyrator','400':'npnDarlington','401':'comparator',nor:'nortonAmp','402':'ota','407':'optocoupler','409':'opampReal','417':'unijunction','208':'customLogic','413':'sram','436':'rom',BusTransceiver:'busTransceiver','414':'timeDelayRelay','425':'relayCoil','426':'relayContact','428':'motorProtectionSwitch','412':'crystal','430':'crossSwitch','180':'tristateBuffer','422':'delayBuffer',
    '158':'voltageControlledOscillator','194':'monostable','432':'analogMultiplexer','161':'phaseComparator','166':'dac','167':'adc','184':'multiplexer','185':'demultiplexer','186':'pisoShift','188':'sequenceGenerator','189':'sipoShift','197':'sevenSegmentDecoder',
    '163':'ringCounter','164':'counter','421':'loadCounter',
    '159':'analogSwitch','160':'analogSpdtSwitch','182':'schmittTrigger','183':'invertingSchmittTrigger',
    '169':'tappedTransformer','170':'sweepSource','171':'transmissionLine','172':'variableVoltage','173':'triode','174':'potentiometer',
    '175':'tunnelDiode','176':'varactor','177':'scr','178':'relay','179':'currentConveyor','181':'lamp','187':'sparkGap','207':'labeledNode',
    '200':'amSource','201':'fmSource','203':'diac','206':'triac','211':'audioOutput','427':'threePhaseMotor',
    '212':'vcvs','213':'vccs','214':'ccvs','215':'cccs',
    '157':'sevenSegment','209':'polarizedCapacitor','368':'testPoint','370':'ammeter','405':'ledArray','419':'decimalDisplay',
    bli:'busInput','433':'busSplitter',ins:'instructionDisplay','196':'fullAdder',cc:'subcircuit',
  };
  const quarterTurn=angle=>((Math.round(angle/(Math.PI/2))*90)%360+360)%360;
  const midpoint=(a,b)=>({x:a.x+(b.x-a.x)/2,y:a.y+(b.y-a.y)/2});
  const sidePins={'180':'enable',a:'minus',S:'a',t:'collector',f:'source',j:'source','159':'control','160':'a','173':'plate','174':'wiper','177':'gate','206':'gate'};
  const drawingKinds={x:'text',b:'box','423':'line'};
  const textEscapes={n:'\n',r:'\r',s:' ',p:'+',q:'=',h:'#',a:'&'};
  const unescapeText=text=>text==='\\0'?'':text.replace(/\\(.)/gs,(_,key)=>textEscapes[key]??key);
  const legacyCompositeTypes={
    WireElm:'w',GroundElm:'g',ResistorElm:'r',CapacitorElm:'c',PolarCapacitorElm:'209',InductorElm:'l',
    DiodeElm:'d',ZenerElm:'z',LEDElm:'162',TransistorElm:'t',MosfetElm:'f',JfetElm:'j',
    VoltageElm:'v',RailElm:'R',CurrentElm:'i',LogicInputElm:'L',LogicOutputElm:'M',OutputElm:'O',
    InverterElm:'I',AndGateElm:'150',NandGateElm:'151',OrGateElm:'152',NorGateElm:'153',XorGateElm:'154',
    XnorGateElm:'431',SwitchElm:'s',Switch2Elm:'S',AnalogSwitchElm:'159',AnalogSwitch2Elm:'160',
    DFlipFlopElm:'155',JKFlipFlopElm:'156',TFlipFlopElm:'193',CounterElm:'164',DecadeElm:'163',
    MultiplexerElm:'184',DeMultiplexerElm:'185',LatchElm:'168',HalfAdderElm:'195',FullAdderElm:'196',
    ADCElm:'167',DACElm:'166',SRAMElm:'413',ROMElm:'436',CustomLogicElm:'208',CustomCompositeElm:'410',
    OpAmpElm:'a',TimerElm:'165',SchmittElm:'182',InvertingSchmittElm:'183',CC2Elm:'179',
    PotElm:'174',TransformerElm:'T',TappedTransformerElm:'169',TriodeElm:'173',
    VCVSElm:'212',VCCSElm:'213',CCVSElm:'214',CCCSElm:'215',
  };

  function readLegacyCompositeModels(text){
    const models=new Map(),diagnostics=[],legacyDefinitions=[];
    for(const [index,raw] of text.replace(/^\uFEFF/,'').split(/\r\n|\r|\n/).entries()){
      const [tag,...fields]=raw.trim().split(/\s+/);
      const line=index+1;
      if(tag==='32'||tag==='!'){legacyDefinitions.push(raw.trim());continue;}
      if(tag!=='.')continue;
      try{
        const [encoded,flags,columns,rows,count]=fields;
        const name=unescapeText(encoded??''),width=Number(columns),height=Number(rows),terminals=Number(count);
        const inRange=(value,min,max)=>Number.isSafeInteger(value)&&value>=min&&value<=max;
        if(!name.trim()||name.length>80||models.has(name)||!inRange(Number(flags),0,1)||
          !inRange(width,1,32)||!inRange(height,1,32)||!inRange(terminals,1,2*(width+height))||fields.length!==7+4*terminals)
          throw new Error('Invalid or duplicate legacy subcircuit definition');
        const pins=[],slots=new Set();
        for(let i=0;i<terminals;i++){
          const [encodedLabel,rawNode,rawPosition,rawSide]=fields.slice(5+4*i,9+4*i);
          const label=unescapeText(encodedLabel),node=Number(rawNode),position=Number(rawPosition),side=Number(rawSide);
          const slot=`${side}:${position}`;
          if(!label.trim()||label.length>80||!inRange(node,0,2147483647)||!inRange(side,0,3)||
            !inRange(position,0,(side<2?width:height)-1)||slots.has(slot))throw new Error('Invalid legacy subcircuit terminal');
          slots.add(slot);
          pins.push({label,side,position,width:1,nodes:[node]});
        }
        const rowsOfNodes=unescapeText(fields.at(-2)).split('\r').map(row=>row.trim()).filter(Boolean);
        const children=rowsOfNodes.map(row=>{
          const [type,...rawNodes]=row.split(/[\s+]+/);
          const nodes=rawNodes.map(Number);
          if(!nodes.every(node=>inRange(node,0,2147483647)))throw new Error('Invalid legacy subcircuit node');
          return {type,nodes};
        });
        const dump=unescapeText(fields.at(-1)).trim().split(/\s+/).filter(Boolean);
        if(dump.length!==children.length)throw new Error('Legacy subcircuit definition is missing element settings');
        models.set(name,{name,line,columns:width,rows:height,pins,children,dump,legacy:true,showName:!!Number(flags)});
      }catch(error){diagnostics.push({severity:'error',line,code:'INVALID_SUBCIRCUIT_MODEL',message:error.message});}
    }
    return {models,diagnostics,legacyDefinitions};
  }

  let presets;
  function builtinModels(){
    if(!presets){
      presets=readLegacyCompositeModels([...Presets.transistors,...Presets.definitions].join('\n'));
      if(presets.diagnostics.length)throw new Error(presets.diagnostics[0].message);
      const names=new Map([['~LM317-v2','LM317'],['~TL431','TL431']]);
      for(const model of presets.models.values()){
        model.builtin=true;
        model.title=names.get(model.name);
      }
    }
    return presets;
  }
  const sliderProperties=new Map([
    ['resistor',['resistance','Resistance (ohms)']],
    ['potentiometer',['resistance','Resistance (ohms)']],
    ['capacitor',['capacitance','Capacitance (F)']],
    ['polarizedCapacitor',['capacitance','Capacitance (F)']],
    ['inductor',['inductance','Inductance (H)']],
    ['currentSource',['current','Current (A)']],
    ['npn',['beta','Beta/hFE']],['pnp',['beta','Beta/hFE']],
  ]);
  const sliderAttributes=new Set(['e','ei','en','mn','mx','st','stp','ss','log']);

  function sliderTarget(record,item,name){
    if(!record?.component)return null;
    const basic=sliderProperties.get(record.kind);
    if(basic&&(name?name===basic[1]:item===0))return {field:basic[0],positive:basic[0]!=='current'};
    const waveform=record.parameters.waveform;
    if(!waveform||!['voltageSource','voltageRail'].includes(record.kind))return null;
    if(record.adjustableVoltage&&(name?name==='Voltage':item===0))return {field:'waveform.voltage'};
    if(waveform.kind==='dc')return null;
    if(!record.invertedSine&&(name?name==='Max Voltage':item===0))return {field:'waveform.amplitude',nonnegative:waveform.kind==='sine'};
    if(name?name==='DC Offset (V)':item===2)return {field:'waveform.offset'};
    if(!record.invertedSine&&name==='Phase Offset (degrees)')return {field:'waveform.phase',factor:Math.PI/180};
    if(name?name==='Frequency (Hz)':item===3)return {field:'waveform.frequency',positive:true};
    if(['square','pulse'].includes(waveform.kind)&&(name?name==='Duty Cycle':item===6))return {field:'waveform.dutyCycle',percent:true};
    return null;
  }

  function legacyAdjustable(tokens){
    const [element,...settings]=tokens;
    if(element==='-1')return null;
    const flags=settings[0]?.startsWith('F')?Number(settings.shift().slice(1)):0;
    if(!Number.isInteger(flags)||flags<0||flags>3)throw new Error('Unsupported legacy slider flags');
    const [item,min,max,...tail]=settings;
    // Some text serializers wrote the shared index even for independent sliders.
    const shared=flags&1?tail.shift():tail[0]==='-1'&&tail.length>1?tail.shift():'-1';
    const [label,step]=tail;
    if(!label||tail.length>2)throw new Error('Malformed legacy slider');
    return {e:element,ei:item,mn:min,mx:max,st:unescapeText(label.replace(/%2b/ig,'+')),stp:step,ss:shared,log:flags&2?1:0};
  }

  function restoreAdjustables(doc,records,adjustables,diagnostic){
    const slots=[],leaders=[];
    for(const {line,tokens,node} of adjustables){
      const originalElement=node?node.attrs.e:tokens[0];
      if(originalElement==='-1')continue;
      const target=/^\d+$/.test(originalElement??'')?records[Number(originalElement)]:null;
      // Falstad assigns positions before dropping unsupported property controls.
      const index=slots.length;
      if(target)slots.push(null);
      try{
        if(node&&(node.children.length||node.text?.trim()||Object.keys(node.attrs).some(key=>!sliderAttributes.has(key))))
          throw new Error('Unsupported slider options');
        const a=node?node.attrs:legacyAdjustable(tokens);
        if(!a||a.e==='-1')continue;
        const item=Number(a.ei??0),log=Number(a.log??0),shared=Number(a.ss??-1);
        const property=sliderTarget(target,item,a.en);
        if(!property||!Number.isInteger(item)||item<0||![0,1].includes(log)||!Number.isInteger(shared)||shared< -1)
          throw new Error('Slider target or settings could not be restored');
        const scale=property.factor??(property.percent ? .01 : 1);
        const originalMin=Number(a.mn??1)*scale,originalMax=Number(a.mx??1000)*scale;
        const step=Number(a.stp??0)*scale;
        // Wires' periodic waveform models require a nonzero high and low interval.
        const dutyEnd=value=>value===0?Number.EPSILON:value===1?1-Number.EPSILON:value;
        const min=property.percent?dutyEnd(originalMin):originalMin;
        const max=property.percent?dutyEnd(originalMax):originalMax;
        const low=Math.min(min,max),high=Math.max(min,max);
        if(!Number.isFinite(max-min)||min===max||!Number.isFinite(step)||step<0||
           ((property.positive||log)&&low<=0)||property.nonnegative&&low<0||property.percent&&(low<=0||high>=1)||
           shared===-1&&(!a.st?.trim()||a.st.length>200)||index>=1000)
          throw new Error('Slider bounds or label could not be restored');
        const componentId=target.component.id,field=property.field;
        const scaleMode=log?{logarithmic:true}:{};
        if(shared===-1){
          const slider={id:`falstad-slider-${line}`,componentId,field,label:a.st,min,max,step:step||Math.max(Number.MIN_VALUE,(high-low)/100),...scaleMode};
          const leader={slider,step,originalStep:Number(a.stp??0),line};
          slots[index]=leader;
          leaders.push(leader);
          continue;
        }
        const leader=slots[shared];
        if(!leader)throw new Error('The shared slider refers to a missing or unsupported control');
        const {slider}=leader;
        const matches=item=>item.componentId===componentId&&item.field===field;
        if(matches(slider)||slider.linked?.targets.some(matches))throw new Error('The shared slider repeats the same property');
        const sharedStep=leader.originalStep*scale;
        if(!Number.isFinite(sharedStep))throw new Error('The shared slider step could not be restored');
        const linked=slider.linked??={step:leader.step,targets:[]};
        linked.targets.push({componentId,field,min,max,step:sharedStep,...scaleMode});
      }catch(error){diagnostic('warning',line,'UNSUPPORTED_PRESENTATION',error.message);}
    }
    const sliders=leaders.flatMap(({slider,line})=>{
      if(slider.max>slider.min||slider.linked)return [slider];
      diagnostic('warning',line,'UNSUPPORTED_PRESENTATION','A descending range requires a shared control');
      return [];
    });
    if(sliders.length)doc.layout.propertySliders=sliders;
  }
  const oldLedModel={name:'old-default-led',mode:'advanced',saturationCurrent:2.2349907006671927e-18,seriesResistance:0,emissionCoefficient:2,breakdownVoltage:0};
  const transistorDumpFields=[
    'saturationCurrent','forwardRollOff','beLeakageCurrent','beLeakageEmissionCoefficient',
    'reverseRollOff','bcLeakageCurrent','bcLeakageEmissionCoefficient','forwardEmissionCoefficient',
    'reverseEmissionCoefficient','forwardEarlyVoltage','reverseEarlyVoltage','reverseBeta',
    'beCapacitance','beJunctionPotential','beGradingCoefficient','bcCapacitance',
    'bcJunctionPotential','bcGradingCoefficient','forwardTransitTime','reverseTransitTime',
  ];
  const reciprocalTransistorFields=new Set(['forwardRollOff','reverseRollOff','forwardEarlyVoltage','reverseEarlyVoltage']);

  function chipLayout({x1,y1,flags},offsets,columns,rows,pins,anchorRow=(rows-1)/2,anchorColumn=(columns-1)/2) {
    const spacing=flags&1?16:32;
    const transpose=!!(flags&4096),flipX=!!(flags&1024),flipY=!!(flags&2048);
    const point=(column,row)=>{
      let [x,y]=transpose?[row,column]:[column,row];
      if(flipX)x=(transpose?rows:columns)-1-x;
      if(flipY)y=(transpose?columns:rows)-1-y;
      return {x:x1+spacing*(1+x),y:y1+spacing*y};
    };
    const start=point(-1,0),end=point(columns,0),mirror=(transpose!==flipX)!==flipY;
    const direction=mirror?-1:1;
    const rotation=quarterTurn(Math.atan2(direction*(end.y-start.y),direction*(end.x-start.x)));
    return {anchor:point(anchorColumn,anchorRow),offsets,rotation,mirror,originOffset:[0,0],
      posts:pins.map(([column,row])=>point(column,row)),
      along:transpose?'y':'x',across:transpose?'x':'y',minScale:400/(3*spacing)};
  }

  function diodeModel(drop,breakdown,line) {
    if(drop===.805904783&&breakdown===0)return 'default';
    if(drop===.805904783&&breakdown===5.6)return 'default-zener';
    if(drop===2.1024259&&breakdown===0)return {...oldLedModel};
    return {name:`Imported diode ${line}`,mode:'advanced',saturationCurrent:1/Math.expm1(drop/(.025865*2)),breakdownVoltage:breakdown,seriesResistance:0,emissionCoefficient:2};
  }

  function annotationText(tokens,escaped) {
    const text=tokens.join(' ');
    const decoded=escaped?unescapeText(text):text.replace(/%2b/ig,'+');
    return decoded.replace(/\\(.)/gs,(_,key)=>key==='n'?'\n':key).replace(/\r\n?/g,'\n');
  }

  function rectangularLayout(offsets,posts,start,end,corner,first,last,side) {
    const dx=end.x-start.x,dy=end.y-start.y;
    const along=dx?'x':'y',across=dx?'y':'x';
    const localX=offsets[last][0]-offsets[first][0],localY=offsets[last][1]-offsets[first][1];
    const sideX=localX?0:offsets[side][0]-offsets[first][0];
    const sideY=localX?offsets[side][1]-offsets[first][1]:0;
    let rotation=quarterTurn(Math.atan2(dy,dx)-Math.atan2(localY,localX));
    const [rx,ry]=Geometry.rotateOffset(sideX,sideY,rotation);
    const mirror=(dx?ry:rx)*(corner[across]-start[across])<0;
    if(mirror&&localX)rotation=(rotation+180)%360;
    const span=Math.hypot(localX,localY)+2*Catalog.grid;
    const minScale=Math.max(span/Math.hypot(dx,dy),Math.hypot(sideX,sideY)/Math.abs(corner[across]-start[across]));
    return {anchor:midpoint(start,corner),offsets,rotation,mirror,originOffset:[0,0],posts,along,across,minScale};
  }

  function thyristorPosts({type,x1,y1,x2,y2,flags},grid) {
    const dx=x2-x1,dy=y2-y1,horizontal=Math.abs(dx)>Math.abs(dy);
    const end={x:horizontal?x2:x1,y:horizontal?y1:y2};
    // Legacy SCRs used the diagonal length even after straightening the main posts.
    const length=type==='177'&&!(flags&1)?Math.hypot(dx,dy):Math.max(Math.abs(dx),Math.abs(dy));
    const leadLength=(length-16)/2;
    const gateLength=grid+leadLength%grid;
    if(leadLength<gateLength)throw new Error('Thyristor is too short for a gate post');
    const direction=(horizontal?-1:1)*Math.sign(dx)*Math.sign(dy)||1;
    const fraction=(length+16)/(2*length);
    const round=value=>Math.floor(value+.48);
    const lead={x:round(x1*(1-fraction)+end.x*fraction),y:round(y1*(1-fraction)+end.y*fraction)};
    const gateFraction=gateLength/leadLength;
    const side=2*grid*direction;
    const gate={
      x:round(lead.x*(1-gateFraction)+end.x*gateFraction+(horizontal?0:Math.sign(dy)*side)),
      y:round(lead.y*(1-gateFraction)+end.y*gateFraction-(horizontal?Math.sign(dx)*side:0)),
    };
    if(type==='177'){
      const snap=value=>Math.floor((value+grid/2-1)/grid)*grid;
      gate.x=snap(gate.x);gate.y=snap(gate.y);
    }
    return [{x:x1,y:y1},end,gate];
  }

  function symbolLayout(record,component) {
    const {type,pins,x1,y1,x2,y2}=record;
    const start={x:x1,y:y1},end=['174','177','206','Gyrator'].includes(type)?record.posts[1]:{x:x2,y:y2};
    const offsets=Catalog.componentPins(component),first=offsets[type==='173'?'grid':pins[0]];
    const dx=end.x-start.x,dy=end.y-start.y;
    if(type==='cc'){
      const {columns,rows,ports}=component.parameters;
      const layout=chipLayout({...record,flags:(record.flags&~1)|((record.flags&2)?1:0)},offsets,columns,rows,
        ports.map(({side,position})=>[[-1,position],[columns,position],[position,-1],[position,rows]][(side+2)%4]),
        Math.floor((rows-1)/2),Math.floor((columns-1)/2));
      layout.minScale=Catalog.grid*Catalog.definitions.subcircuit.drawingScale/(record.flags&2?16:32);
      return layout;
    }
    if(Catalog.flipFlopKind(component.kind))return chipLayout(record,offsets,2,3,Catalog.flipFlopLayout(component.kind,component.parameters).map(([,column,row])=>[column,row]));
    if(type==='433'){
      const bits=component.parameters.bits;
      const posts=[[-1,0],...Array.from({length:bits},(_,i)=>[2,bits-1-i])];
      return chipLayout(record,offsets,2,bits,posts,Math.floor((bits-1)/2));
    }
    if(type==='196'&&component.parameters.busMode){
      return chipLayout(record,offsets,2,3,Catalog.fullAdderBusPosts.map(([,column,row])=>[column,row]));
    }
    if(type==='168'){
      const rows=record.lsbFirst?[0,1,2,3]:[3,2,1,0];
      const posts=[...rows.map(row=>[-1,row]),...rows.map(row=>[2,row]),[-1,4]];
      return chipLayout(record,offsets,2,5,posts);
    }
    if(Catalog.discreteChipKind(component.kind)){
      const native=Catalog.discreteChipLayout(component.kind,component.parameters);
      const {columns,rows,pins}=native,anchor=Catalog.discreteChipAnchor(native);
      const posts=pins.map(([,column,row])=>[column,row]);
      const layout=chipLayout(record,offsets,columns,rows,posts,anchor.row,anchor.column);
      return {...layout,minScale:50/(record.flags&1?16:32),postAxes:posts.map(([,row])=>row<0||row===rows?layout.across:layout.along)};
    }
    if(Catalog.counterKind(component.kind)){
      const {columns,rows,pins,anchorRow,anchorColumn}=Catalog.counterLayout(component.kind,component.parameters);
      const posts=pins.map(([,column,row])=>[column,row]);
      const layout=chipLayout(record,offsets,columns,rows,posts,anchorRow,anchorColumn);
      const minScale=100/(record.flags&1?16:32);
      return {...layout,minScale,postAxes:posts.map(([,row])=>row<0||row>=rows?layout.across:layout.along)};
    }
    if(type==='178'){
      const {poleCount,coilStyle}=component.parameters,len=Math.hypot(dx,dy);
      const direction=(dy===0?Math.sign(dx):Math.sign(dy))*(record.flags&8?-1:1);
      const mirror=direction<0;
      const rotation=quarterTurn(Math.atan2(dy,dx)+(mirror?Math.PI:0));
      const posts=Catalog.relayPostOffsets(poleCount,coilStyle).map(([along,across])=>({
        x:Math.floor(x1+along*dx-across*16*direction*dy/len+.48),
        y:Math.floor(y1+along*dy+across*16*direction*dx/len+.48),
      }));
      const along=Math.abs(dx)>=Math.abs(dy)?'x':'y';
      return {anchor:midpoint(start,end),offsets,rotation,mirror,originOffset:[0,0],posts,
        along,across:along==='x'?'y':'x',minScale:Math.max(50/16,200/len)};
    }
    if(type==='165'){
      const layout=chipLayout(record,offsets,3,5,Catalog.timerPostOffsets.slice(0,pins.length));
      return {...layout,minScale:100/(record.flags&1?16:32)};
    }
    if(type==='179'){
      const layout=chipLayout(record,offsets,2,3,Catalog.conveyorPostOffsets);
      return {...layout,minScale:(offsets.z[0]-offsets.x[0])/(3*(record.flags&1?16:32))};
    }
    if(Catalog.controlledSourceKind(component.kind)){
      const {inputCount}=component.parameters;
      const posts=Catalog.controlledSourcePosts(component.kind,inputCount).map(([,column,row])=>[column,row]);
      const layout=chipLayout(record,offsets,2,Math.max(2,inputCount),posts,0);
      return {...layout,minScale:200/(3*(record.flags&1?16:32))};
    }
    if(Catalog.displayChipKind(component.kind)&&type!=='ins'){
      const {columns,rows,pins}=Catalog.displayChipLayout(component.kind,component.parameters);
      const posts=pins.map(([,column,row])=>[column,row]);
      const layout=chipLayout(record,offsets,columns,rows,posts);
      const smaller=Math.min(columns,rows);
      const span=type==='157'?100:type==='405'?100*(smaller+2)/(smaller+1):400/3;
      const minScale=span/(record.flags&1?16:32);
      return {...layout,minScale,postAxes:posts.map(([,row])=>row===rows?layout.across:layout.along)};
    }
    if(type==='407'){
      return chipLayout(record,offsets,2,2,[[-1,0],[-1,1],[2,0],[2,1]]);
    }
    if(['400','401','402','409','417','nor'].includes(type)){
      const along=dx?'x':'y',across=dx?'y':'x';
      const mirror=((dx||dy)<0)!==(type==='417'&&!!(record.flags&2));
      const rotation=quarterTurn(Math.atan2(dy,dx)+(mirror?Math.PI:0));
      const span=Math.abs(end[along]-start[along]);
      const layout={anchor:midpoint(start,end),offsets,rotation,mirror,originOffset:[0,0],
        posts:record.posts,along,across,minScale:Math.max(300/span,(type==='401'||type==='nor')&&(record.flags&2)?100/8:100/16)};
      if(type==='409')layout.postAxes=[along,along,along,across,across];
      if(type==='402')layout.postAxes=[along,along,along,across,along];
      return layout;
    }
    if(type==='414'){
      const layout=chipLayout(record,offsets,2,2,[[-1,1],[2,1],[-1,0],[2,0]]);
      return {...layout,minScale:100/(record.flags&1?16:32)};
    }
    if(type==='428'){
      const posts=[0,48,96].flatMap(x=>[{x:x1+x,y:y1},{x:x1+x,y:y1+192}]);
      return {anchor:{x:x1+48,y:y1+96},offsets,rotation:0,mirror:false,originOffset:[0,0],posts,along:'y',across:'x',minScale:100/48};
    }
    if(type==='430'){
      const along=dx?'x':'y',across=dx?'y':'x',[inA,endA,inB,endB]=record.posts;
      return {anchor:midpoint(midpoint(inA,inB),midpoint(endA,endB)),offsets,rotation:quarterTurn(Math.atan2(dy,dx)),mirror:false,
        originOffset:[0,0],posts:record.posts,along,across,minScale:Math.max(300/Math.abs(endA[along]-start[along]),100/48)};
    }
    if(type==='Gyrator')return rectangularLayout(offsets,record.posts,start,end,record.posts[3],'port1Plus','port2Plus','port1Minus');
    if(type==='427'){
      const layout=rectangularLayout(offsets,record.posts,start,end,record.posts[5],'V1','V2','W2');
      return {...layout,anchor:midpoint(start,end)};
    }
    if(type==='171') {
      return rectangularLayout(offsets,record.posts,start,end,record.posts[1],'left','right','leftReturn');
    }
    if(type==='T'||type==='169') {
      const posts=record.posts;
      const primaryEnd=posts[pins.indexOf('p2')];
      const corner=posts[pins.indexOf(component.parameters.reverseSecondary?'s1':'s2')];
      return rectangularLayout(offsets,posts,start,primaryEnd,corner,'p1','p2','s1');
    }
    if(pins.length===1) {
      // Ground and rails attach at the symbol origin. Markers have a lead offset.
      let bodyAngle=-Math.PI/2;
      if(component.kind==='ground')bodyAngle=Math.PI/2;
      else if(first[0]||first[1])bodyAngle=Math.atan2(-first[1],-first[0]);
      return {anchor:start,offsets,rotation:quarterTurn(Math.atan2(dy,dx)-bodyAngle),mirror:false,originOffset:first};
    }

    const anchor=midpoint(start,end),posts=record.posts||[start,end];
    const gate=Catalog.gateKind(component.kind);
    const opposite=offsets[type==='a'||gate?'out':type==='173'?'plate':pins[1]];
    const axisAngle=pins.length===2?Math.atan2(opposite[1]-first[1],opposite[0]-first[0]):0;
    const horizontal=Math.abs(dx)>=Math.abs(dy);
    const angle=horizontal?Math.atan2(0,dx):Math.atan2(dy,0);
    let rotation=quarterTurn(angle-axisAngle),mirror=false;
    const sidePin=gate&&pins.length>2?pins[0]:sidePins[type];
    if(sidePin) {
      const side=type==='a'||gate?start:type==='174'||type==='159'||type==='180'?anchor:end;
      const post=posts[pins.indexOf(sidePin)];
      const [sideX,sideY]=Geometry.rotateOffset(...offsets[sidePin],rotation);
      mirror=sideX*(post.x-side.x)+sideY*(post.y-side.y)<0;
      if(mirror)rotation=(rotation+180)%360;
    }

    const originOffset=pins.length===2?[(first[0]+opposite[0])/2,(first[1]+opposite[1])/2]:[0,0];
    const along=horizontal?'x':'y',across=horizontal?'y':'x';
    const span=Math.abs(end[along]-start[along]);
    const pinSpan=pins.length===2?Math.hypot(opposite[0]-first[0],opposite[1]-first[1]):opposite[0]-first[0];
    const needsElbow=(sidePin&&type!=='174'&&type!=='159')||start[across]!==end[across];
    let minScale=(pinSpan+(needsElbow?2*Catalog.grid:0))/span;
    // Leave a full grid interval between each input post and the centerline.
    if(type==='a')minScale=Math.max(minScale,Catalog.grid/Math.abs(posts[0][across]-start[across]));
    if(gate&&pins.length>3)minScale=Math.max(minScale,Catalog.grid/(record.flags&1?8:16));
    if(type==='180')minScale=Math.max(minScale,Math.abs(offsets.enable[1])/16);
    if(type==='159'||type==='160')minScale=Math.max(minScale,Math.abs(offsets.control[1])/16);
    if(type==='174')minScale=Math.max(minScale,Math.abs(offsets.wiper[1]/(posts[2][across]-anchor[across])));
    if(type==='177'||type==='206')minScale=Math.max(minScale,Math.abs(offsets.gate[1])/Math.abs(posts[2][across]-end[across]));
    return {anchor,offsets,rotation,mirror,originOffset,posts,along,across,minScale};
  }

  function importText(text, options={}) {
    if(typeof text!=='string'||text.length>5_000_000)return {document:null,diagnostics:[{severity:'error',line:0,code:'INVALID_INPUT',message:'Expected circuit text smaller than 5 MB'}]};
    if(text.trimStart().startsWith('<')) {
      const converted=XML.toLegacy(text,{definitionsOnly:options.definitionsOnly,builtinModels:builtinModels().models});
      if(converted.diagnostics.some(d=>d.severity==='error'))return {document:null,diagnostics:converted.diagnostics};
      if(options.definitionsOnly)return importDefinitions(converted,options);
      const result=importLegacy(converted.text,options,converted,{remaining:50000,stack:[]});
      result.diagnostics=[
        ...converted.diagnostics,
        ...result.diagnostics.map(d=>({...d,line:d.line?converted.sourceLines[d.line-1]||d.line:0})),
      ].sort((a,b)=>a.line-b.line);
      return result;
    }
    const legacy=readLegacyCompositeModels(text);
    if(legacy.diagnostics.length)return {document:null,diagnostics:legacy.diagnostics};
    if(options.definitionsOnly)return importDefinitions(legacy,options);
    return importLegacy(text,options,undefined,{remaining:50000,stack:[],legacy});
  }

  function importDefinitions(converted,options){
    const diagnostics=[...converted.diagnostics];
    if(!converted.models.size)return {document:null,diagnostics:[...diagnostics,{severity:'error',line:0,code:'NO_SUBCIRCUIT_MODELS',message:'No subcircuit definitions found'}]};
    const document=Document.empty();
    document.title=options.title||'Imported subcircuit models';
    document.subcircuitModels=[];
    const context={remaining:50000,stack:[],...(converted.legacyDefinitions?{legacy:converted}:{})};
    for(const model of converted.models.values()){
      const report=(code,message)=>diagnostics.push({severity:'warning',line:model.line,code,message});
      try{
        const parameters=importSubcircuit({model,state:[]},converted,context,document.simulation,report);
        document.subcircuitModels.push({id:`imported-model-${document.subcircuitModels.length+1}`,parameters});
      }catch(error){
        diagnostics.push({severity:'error',line:model.line,code:'INVALID_SUBCIRCUIT_MODEL',message:error.message});
      }
    }
    if(diagnostics.some(d=>d.severity==='error'))return {document:null,diagnostics};
    try{Document.validate(document);}catch(error){
      return {document:null,diagnostics:[...diagnostics,{severity:'error',line:0,code:'INVALID_DOCUMENT',message:error.message}]};
    }
    return {document,diagnostics};
  }

  function importSubcircuit(instance,xml,context,options,report) {
    const {model,state,highVoltage}=instance;
    if(context.stack.includes(model.name)||context.stack.length>=16)throw new Error(`Recursive or excessively nested subcircuit ${model.name}`);
    context.remaining-=model.children.length;
    if(context.remaining<0)throw new Error('Expanded subcircuits exceed 50000 records');
    if(model.legacy)return importLegacySubcircuit(instance,xml,context,options,report);
    const display=new Set(['w','rw','ln','o','Scope','x','b','Line','adj']);
    const definitions=new Set(['clm','rlm','tm']);
    const states=new Map();
    for(const child of state){
      const index=Number(child.attrs.ix);
      if(!/^\d+$/.test(child.attrs.ix??'')||states.has(index))throw new Error('Invalid subcircuit state index');
      states.set(index,child);
    }
    let index=0;
    const children=model.children.map(child=>{
      if(display.has(child.name)||definitions.has(child.name)||child.name==='g'&&child.attrs.x)return child;
      const saved=states.get(index++);
      if(!saved)return child;
      states.delete(index-1);
      const {ix,...attrs}=saved.attrs;
      if(child.name!==saved.name||Object.keys(attrs).some(key=>!['o','i','vd','vbe','vbc','p','va','te',...Array.from({length:32},(_,i)=>'v'+i)].includes(key)))
        throw new Error('Unsupported subcircuit instance state');
      return {...child,attrs:{...child.attrs,...attrs},children:saved.children.length?saved.children:child.children,text:saved.text??child.text};
    });
    if(states.size)throw new Error('Subcircuit state index is outside the definition');
    const names=new Set(children.filter(child=>definitions.has(child.name)).map(child=>child.name+':'+child.attrs.nm));
    const inherited=xml.modelRecords.filter(child=>!names.has(child.name+':'+child.attrs.nm));
    const converted=XML.toLegacy(null,{root:{name:'cir',attrs:{ts:String(options.timeStep)},line:model.line,children:[...inherited,...children]},models:xml.models,builtinModels:xml.builtinModels,modelRecords:[...inherited,...children.filter(child=>definitions.has(child.name))],internal:true});
    const errors=converted.diagnostics.filter(d=>d.severity==='error');
    if(errors.length)throw new Error(`${model.name}, line ${errors[0].line}: ${errors[0].message}`);
    context.stack.push(model.name);
    let result;
    try{result=importLegacy(converted.text,{id:`subcircuit:${model.name}`,title:model.name,ports:model.pins},converted,context);}
    finally{context.stack.pop();}
    if(!result.document){
      const failure=result.diagnostics.find(d=>d.severity==='error');
      throw new Error(`${model.name}, line ${converted.sourceLines[failure.line-1]??model.line}: ${failure.message}`);
    }
    for(const warning of [...converted.diagnostics,...result.diagnostics])report(warning.code,`${model.name}: ${warning.message}`);
    return subcircuitInstanceParameters(model,result,highVoltage);
  }

  function subcircuitInstanceParameters(model,result,highVoltage){
    return {columns:model.columns,rows:model.rows,
      ports:model.pins.map(({label,side,position,width},i)=>({label,side,position,width,terminal:result.terminals[i]})),
      circuit:result.document,...(model.showName===undefined?{}:{showName:model.showName}),...(highVoltage?{highVoltage}:{})};
  }

  function importLegacySubcircuit(instance,source,context,options,report){
    const {model,state,highVoltage,escaped=true}=instance;
    const legacy=model.builtin?builtinModels():context.legacy??source;
    const lines=[`$ 0 ${options.timeStep}`, ...legacy.legacyDefinitions];
    const metadata=Object.fromEntries(['nodeNumbers','routes','scopes','adjustables','switchProperties','optocouplers',
      'memoryContents','crystals','instances','bitOrders'].map(key=>[key,new Map()]));
    if(state.length&&state.length!==model.children.length)throw new Error('Legacy subcircuit instance settings do not match its definition');
    for(const [index,child] of model.children.entries()){
      const tag=legacyCompositeTypes[child.type];
      if(!tag)throw new Error(`Unsupported legacy subcircuit element ${child.type}`);
      const packed=state[index]??model.dump[index];
      const parameters=state.length&&!escaped?packed.replaceAll('_',' '):unescapeText(packed);
      const x=384*(index%6),y=1024*Math.floor(index/6);
      metadata.nodeNumbers.set(lines.length+1,child.nodes);
      lines.push(`${tag} ${x} ${y} ${x+96} ${y} ${parameters.trim()}`);
    }
    context.stack.push(model.name);
    let result;
    try{
      result=importLegacy(lines.join('\n'),{id:`subcircuit:${model.name}`,title:model.title??model.name,ports:model.pins},metadata,context);
    }finally{context.stack.pop();}
    if(!result.document)throw new Error(`${model.name}: ${result.diagnostics.find(d=>d.severity==='error').message}`);
    for(const warning of result.diagnostics)report(warning.code,`${model.name}: ${warning.message}`);
    return subcircuitInstanceParameters(model,result,highVoltage);
  }

  function importLegacy(text, options, xml, context) {
    const diagnostics=[],records=[],scopes=[],adjustables=[];
    const diagnostic=(severity,line,code,message)=>diagnostics.push({severity,line,code,message});
    const doc={schemaVersion:1,id:options.id||'falstad-import',title:options.title||'Imported Falstad circuit',electrical:{components:[],junctions:[],wires:[]},layout:{components:{},junctions:{},wires:{}},probes:[],simulation:{timeStep:5e-6}};
    let header=false,legacyGrid=16;
    const logicModels=new Map(),transistorModels=new Map();
    const lines=text.replace(/^\uFEFF/,'').split(/\r\n|\r|\n/);
    for(let index=0;index<lines.length;index++) {
      const raw=lines[index].trim(); if(!raw)continue;
      const tokens=raw.split(/\s+/),tag=tokens.shift(),line=index+1;
      // Older text exports use the ASCII codes of R and v for these sources.
      const type=tag==='82'?'R':tag==='118'?'v':tag==='410'?'cc':tag;
      const number=(i,fallback)=>{const value=tokens[i]===undefined?fallback:Number(tokens[i]);if(!Number.isFinite(value))throw new Error(`Invalid or missing numeric field ${i+1}`);return value;};
      const flagsAllowed=(flags,mask)=>{if((flags&mask)!==flags)throw new Error(`Unsupported flags ${flags} for ${type}`);};
      try {
        if(type==='.')continue;
        if(type==='!'){
          const name=unescapeText(tokens[0]??'');
          if(tokens.length!==6||!name||logicModels.has(name)||number(1)!==0)throw new Error('Invalid or unsupported custom logic model');
          logicModels.set(name,{modelName:name,inputLabels:unescapeText(tokens[2]),outputLabels:unescapeText(tokens[3]),rules:unescapeText(tokens[5])});
          continue;
        }
        if(type==='32'){
          const name=unescapeText(tokens[0]??'');
          if(transistorModels.has(name)||number(1)!==0||tokens.length>2+transistorDumpFields.length)
            throw new Error('Invalid or duplicate custom transistor model');
          const model={name};
          for(const [index,key] of transistorDumpFields.entries()){
            const value=number(index+2,index>=12?Catalog.transistorModelFields[key].default:undefined);
            model[key]=reciprocalTransistorFields.has(key)&&value!==0?1/value:value;
          }
          Catalog.resolveTransistorModel(model);
          transistorModels.set(name,model);
          continue;
        }
        if(type==='$') {
          if(header)throw new Error('Multiple circuit headers');header=true;
          const flags=number(0);if(!Number.isSafeInteger(flags)||flags<0||flags>255)throw new Error('Invalid circuit flags');
          if(flags&128)throw new Error('Automatic DC operating point is not supported');
          const timeStep=number(1);
          doc.simulation=Document.validateSimulation({timeStep,...(flags&64?{minTimeStep:number(6,Math.min(timeStep,5e-11))}:{})});
          legacyGrid=flags&2?8:16;
          continue;
        }
        if(type==='o'||type==='403'){
          // Embedded scopes occupy an element index in Falstad, even without posts.
          if(type==='403')records.push({type,line});
          scopes.push({line,tokens,xml:xml?.scopes.get(line),onSheet:type==='403'});continue;
        }
        if(type==='&'||type==='38'){
          adjustables.push({line,tokens,node:xml?.adjustables.get(line)});continue;
        }
        if(type==='h'){
          diagnostic('warning',line,'UNSUPPORTED_PRESENTATION','Hint settings are not imported yet');continue;
        }
        if(type!=='w'&&!Object.hasOwn(drawingKinds,type)&&!Object.hasOwn(types,type)) {
          diagnostic('error',line,'UNSUPPORTED_RECORD',`Unsupported Falstad record ${type}`);continue;
        }
        const [x1,y1,x2,y2,flags]=[0,1,2,3,4].map(i=>number(i));
        if(![x1,y1,x2,y2,flags].every(Number.isSafeInteger)||flags<0)throw new Error('Coordinates and flags must be safe integers');
        const record={type,line,x1,y1,x2,y2,flags};
        if(type==='w'){
          flagsAllowed(flags,15);
          if(tokens.length>5)throw new Error('Unexpected wire fields');
          record.bends=xml?.routes.get(line);
          records.push(record);
          continue;
        }
        if(type==='x'){
          flagsAllowed(flags,7);
          const size=number(5),text=annotationText(tokens.slice(6),!!(flags&4));
          if(!Number.isSafeInteger(size)||size<=0||!tokens[6]||text.length>4096)throw new Error('Invalid text annotation');
          records.push({...record,size,text});continue;
        }
        if(type==='b'||type==='423'){
          flagsAllowed(flags,0);
          if(tokens.length!==5)throw new Error('Unexpected drawing fields');
          records.push(record);continue;
        }
        let kind=types[type],parameters={},maxFields=5;
        if(type==='cc'){
          let instance=xml?.instances.get(line);
          if(tag==='410'){
            flagsAllowed(flags,1|2|1024|2048|4096);
            const name=unescapeText(tokens[5]??''),model=context.legacy?.models.get(name)??builtinModels().models.get(name);
            if(!model)throw new Error(`Unknown subcircuit ${name}`);
            instance={model,state:tokens.slice(6),escaped:!!(flags&1)};
            maxFields=tokens.length;
          }
          if(!instance)throw new Error('Missing subcircuit definition');
          parameters=importSubcircuit(instance,xml,context,doc.simulation,(code,message)=>diagnostic('warning',line,code,message));
        }
        if(type==='bli'){
          flagsAllowed(flags,0);
          parameters={bits:number(5,4),value:number(6,0),highVoltage:number(7,5),lowVoltage:number(8,0)};
          maxFields=9;
        }
        if(type==='433'){
          flagsAllowed(flags,1|1024|2048|4096);
          parameters={bits:number(5,4)};
          maxFields=6;
        }
        if(type==='ins'){
          flagsAllowed(flags,0);
          parameters={bitCount:number(5,4),threshold:number(6,2.5),lookup:unescapeText(tokens[7]??''),busMode:true};
          maxFields=8;
        }
        if(type==='196'){
          flagsAllowed(flags,1|2|1024|2048|4096|8192);
          if(!(flags&2)||number(5)!==4||xml?.bitOrders.get(line)!==2)throw new Error('Expected a four-bit grouped Full Adder');
          parameters={highVoltage:flags&8192?number(6):5,busMode:true};
          maxFields=flags&8192?7:6;
        }
        if(type==='168'){
          flagsAllowed(flags,1|2|4|1024|2048|4096|8192);
          let index=5;
          if(number(index++,4)!==4)throw new Error('Only four-bit latches and registers are supported');
          const highVoltage=flags&8192?number(index++):5;
          let initialValue=0;
          if(flags&2)for(let bit=0;bit<4;bit++){
            if(number(index++)>highVoltage/2)initialValue|=1<<bit;
          }
          parameters={highVoltage,initialValue,edgeTriggered:!(flags&4)};
          record.lsbFirst=xml?.bitOrders.get(line)===1;
          maxFields=index;
        }
        if(Catalog.discreteChipKind(kind)){
          const routing=type==='184'||type==='185'||type==='432',converter=type==='166'||type==='167';
          const memory=Catalog.memoryChipKind(kind);
          const optional=type==='184'||type==='197';
          if(routing&&type!=='184'&&(flags&8))throw new Error('Bus select pins are not supported');
          flagsAllowed(flags,1|1024|2048|4096|8192|(type==='184'?14:optional?6:type==='186'?2:type==='188'?14:memory?6:0));
          let index=5;
          const shift=Catalog.shiftChipKind(kind);
          const bits=converter?number(index++,4):shift?number(index++,8):null;
          const highVoltage=flags&8192?number(index++):5;
          const lsbFirst=xml?.bitOrders.get(line)===1;
          parameters={highVoltage};
          if(type==='208'){
            const model=logicModels.get(unescapeText(tokens[index++]??''));
            if(!model)throw new Error('Unknown custom logic model');
            const count=model.outputLabels.split(',').filter(pin=>pin.trim()).length;
            const values=Array.from({length:count},()=>number(index++,0)>highVoltage/2?'1':'0');
            Object.assign(parameters,model,{initialOutputs:values.join('')});
          }
          if(memory){
            const addressBits=number(index++),dataBits=number(index++),hexDisplay=!!(flags&4);
            const digits=value=>value.toString(hexDisplay?16:10);
            let contents=xml?.memoryContents.get(line);
            if(contents===undefined){
              const rows=[];
              while(index<tokens.length){
                const address=number(index++);
                if(address===-2)break;
                if(!Number.isInteger(address)||address<0)throw new Error('Invalid memory address');
                const values=[];
                while(index<tokens.length&&number(index)>=0)values.push(digits(number(index++)));
                if(!values.length||number(index++)!==-1)throw new Error('Invalid memory data block');
                rows.push(digits(address)+': '+values.join(' '));
              }
              contents=rows.join('\n');
            }
            Object.assign(parameters,{addressBits,dataBits,contents,hexDisplay,reloadOnReset:!!(flags&2),lsbFirst});
            if(kind==='rom'&&xml?.bitOrders.get(line)===2)parameters.busMode=true;
          }
          if(kind==='busTransceiver')Object.assign(parameters,{dataBits:number(index++,4),lsbFirst});
          if(type==='432'){
            if(flags&8192)throw new Error('Analog multiplexer uses a separate threshold');
            parameters={};
          }
          if(converter)Object.assign(parameters,{bits,lsbFirst});
          if(shift){
            Object.assign(parameters,{bits,initialValue:number(index++,0)});
            if(type==='186')parameters.serialInput=!!(flags&2);
          }
          if(type==='188'){
            const modern=!!(flags&2),length=modern?number(index++):8;
            if(!Number.isInteger(length)||length<0||length>4096)throw new Error('Invalid sequence length');
            const sequence=[];
            for(let i=0;i<length;i+=32){
              const word=number(index++);
              if(!Number.isInteger(word)||word<-(2**31)||word>=2**31)throw new Error('Invalid sequence data');
              for(let j=0;j<Math.min(32,length-i);j++)sequence.push(String((word>>>j)&1));
            }
            Object.assign(parameters,{sequence:sequence.join(''),playOnce:!!(flags&4),resetPin:!!(flags&8)});
          }
          if(routing){
            parameters.selectBits=number(index++,2);
            if(type==='184'){
              Object.assign(parameters,{invertedOutput:!!(flags&2),strobePin:!!(flags&4)});
              if(flags&8)parameters.busSelect=true;
              if(tokens[index]!==undefined){
                parameters.inputMode=number(index++);
                parameters.dataBusWidth=number(index++,4);
              }
            }
            if(type==='432')Object.assign(parameters,{onResistance:number(index++,20),offResistance:number(index++,1e10),threshold:number(index++,2.5)});
          }
          if(type==='194'){
            const value=tokens[index++]??'false';
            if(!['true','false'].includes(value))throw new Error('Invalid monostable retrigger setting');
            Object.assign(parameters,{retriggerable:value==='true',delay:number(index++,.01)});
          }
          if(type==='197')Object.assign(parameters,{segmentMode:number(index++,0),blankPin:!!(flags&2),blankOnF:!!(flags&4),lsbFirst});
          maxFields=index;
          Catalog.validateDiscreteChip(kind,parameters);
        }
        if(Catalog.counterKind(kind)){
          const ring=kind==='ringCounter',binary=kind==='counter';
          flagsAllowed(flags,1|1024|2048|4096|8192|(ring?6:binary?12:0));
          const bits=number(5),custom=!!(flags&8192),first=custom?7:6;
          if(!Number.isInteger(bits)||bits<(binary?3:2)||bits>30)throw new Error('Unsupported counter width');
          const highVoltage=custom?number(6):5;
          let initialValue=0;
          for(let i=0;i<bits;i++)if(number(first+i)>highVoltage/2)initialValue+=2**(ring?i:bits-1-i);
          maxFields=first+bits;
          parameters={highVoltage,initialValue,bits};
          if(ring){
            parameters.invertReset=!(flags&4);
            parameters.clockInhibit=!!(flags&2);
          }else{
            if(binary){
              const reset=tokens[maxFields++]??'true';
              if(!['true','false'].includes(reset))throw new Error('Invalid counter reset polarity');
              parameters.invertReset=reset==='true';
              parameters.upDown=!!(flags&4);
              parameters.negativeEdge=!!(flags&8);
            }
            parameters.modulus=number(maxFields++,0);
            parameters.lsbFirst=xml?.bitOrders.get(line)===1;
            if(kind==='loadCounter'&&xml?.bitOrders.get(line)===2)parameters.busMode=true;
          }
          Catalog.validateCounterParameters(kind,parameters);
        }
        if(Catalog.controlledSourceKind(kind)){
          flagsAllowed(flags,1|1024|2048|4096|8192);
          const index=flags&8192?6:5;
          if(flags&8192)number(5);
          if(tokens[index+1]===undefined)throw new Error('Missing controlled-source output expression');
          parameters=Catalog.validateOutput({kind,parameters:{inputCount:number(index),expression:unescapeText(tokens[index+1])}});
          maxFields=index+2;
        }
        if(type==='207'){
          flagsAllowed(flags,13);
          const name=flags&4?unescapeText(tokens.slice(5).join(' ')):tokens.slice(5).join(' ');
          if(!name.trim()||/[\r\n]/.test(name))throw new Error('Invalid labeled net name');
          if(flags&8)diagnostic('warning',line,'UNSUPPORTED_PRESENTATION','Wires uses standard labeled-node appearance');
          parameters={name,...(flags&1?{internal:true}:{})};maxFields=tokens.length;
        }
        if(['400','401','402','409','417','nor'].includes(type)){
          const dx=x2-x1,dy=y2-y1,length=Math.hypot(dx,dy);
          if(!length||dx&&dy)throw new Error('Expected horizontal or vertical analog component geometry');
          const side=[dy/length,-dx/length],sign=Math.sign(dx||dy),start={x:x1,y:y1},end={x:x2,y:y2};
          const point=(fraction,offset)=>{
            const round=value=>Math.floor(value+.48);
            return {x:round(x1+dx*fraction+side[0]*offset),y:round(y1+dy*fraction+side[1]*offset)};
          };
          const unpack=token=>flags&1?unescapeText(token??''):(token??'').replace(/_/g,' ');
          if(type==='nor'){
            flagsAllowed(flags,3);
            const swapInputs=!!(flags&1);
            const offset=(flags&2?8:16)*sign*(swapInputs?-1:1);
            record.posts=[point(0,offset),point(0,-offset),end];
            parameters={swapInputs};
          }
          if(type==='400'){
            flagsAllowed(flags,1);
            const polarity=number(7);
            if(![1,-1].includes(polarity))throw new Error('Invalid Darlington polarity');
            kind=polarity===1?'npnDarlington':'pnpDarlington';
            const stages=[5,6].map(index=>unpack(tokens[index]).trim().split(/\s+/));
            if(stages.some(fields=>fields.length<5||fields.length>6||Number(fields[0])!==0||
              Number(fields[1])!==polarity||fields[5]&&fields[5]!=='default'||fields.slice(2,5).some(value=>!Number.isFinite(Number(value)))))
              throw new Error('Unsupported Darlington transistor settings');
            parameters={beta1:Number(stages[0][4]),beta2:Number(stages[1][4])};
            if(stages.some(fields=>Number(fields[2])||Number(fields[3])))diagnostic('warning',line,'RESET_STATE','Darlington junction voltages are recalculated at startup');
            record.posts=[start,point(1,16*sign*polarity),point(1,-16*sign*polarity)];
            maxFields=8;
          }
          if(type==='401'||type==='409'){
            const real=type==='409',swapped=!!(flags&(real?2:4)),spacing=real||!(flags&2)?16:8;
            flagsAllowed(flags,real?3:7);
            const offset=spacing*sign*(swapped?-1:1);
            record.posts=[point(0,offset),point(0,-offset),end];
            parameters={swapInputs:swapped};
            if(real){
              Object.assign(parameters,{slewRate:number(5,.6),initialCompensationVoltage:number(6,0),currentLimit:number(7,.0231),modelType:number(8,0)});
              const fraction=(length/2-(length/2)%legacyGrid)/length;
              record.posts.push(point(fraction,32*sign),point(fraction,-32*sign));
              maxFields=9;
            }else{
              if(tokens.length!==5&&tokens.length!==8)throw new Error('Invalid comparator record');
              if(tokens.length===8)diagnostic('warning',line,'RESET_STATE','Comparator starts with its built-in internal circuit');
              maxFields=8;
            }
          }
          if(type==='417'){
            flagsAllowed(flags,3);
            record.posts=[start,point(1,-32*sign*(flags&2?-1:1)),end];
          }
          if(type==='402'){
            flagsAllowed(flags,1);
            const rails=[5,6].map(index=>unpack(tokens[index]).trim().split(/\s+/).map(Number));
            if(rails.some(r=>r.length<6||r.some(value=>!Number.isFinite(value))||r[1]!==0))
              throw new Error('OTA requires DC internal supplies');
            parameters={negativeSupply:rails[0][3]+rails[0][4],positiveSupply:rails[1][3]+rails[1][4]};
            if(tokens.length>7)diagnostic('warning',line,'RESET_STATE','OTA transistor junction voltages are recalculated at startup');
            const width=Math.max(94,length),bodyEnd=width/length;
            record.posts=[point(0,32*sign),point(0,-32*sign),start,point((width-16)/length,32),point(bodyEnd,0)];
            maxFields=23;
          }
        }
        if(type==='407'){
          flagsAllowed(flags,1|1024|2048);
          parameters=xml?.optocouplers.get(line)??{ctr:1,diodeModel:'default'};
          if(tokens.length>5&&tokens.length!==8)throw new Error('Invalid optocoupler record');
          if(tokens.length===8)diagnostic('warning',line,'RESET_STATE','Optocoupler starts with its built-in internal circuit');
          maxFields=8;
        }
        if(type==='425'){
          flagsAllowed(flags,0);
          parameters={label:unescapeText(tokens[5]??''),inductance:number(6),initialCoilCurrent:number(7),
            onCurrent:number(8),coilResistance:number(9),offCurrent:number(10),switchingTime:number(11),
            mode:number(12),initialState:number(13,0),initialPosition:number(14,0)};
          maxFields=15;
        }
        if(type==='426'){
          flagsAllowed(flags,6);
          parameters={label:unescapeText(tokens[5]??''),onResistance:number(6),offResistance:number(7),
            initialPosition:number(8,0),normallyClosed:!!(flags&2),iecSymbol:!!(flags&4)};
          maxFields=9;
        }
        if(type==='414'){
          flagsAllowed(flags,1|1024|2048|4096);
          parameters={onDelay:number(5),offDelay:number(6),onResistance:number(7),offResistance:number(8)};
          maxFields=9;
        }
        if(type==='428'){
          flagsAllowed(flags,0);
          if(!['false','true'].includes(tokens[7]))throw new Error('Invalid motor protection state');
          parameters={resistance:number(5),i2t:number(6),initiallyTripped:tokens[7]==='true',label:unescapeText(tokens[8]??'')};
          maxFields=9;
        }
        if(type==='412'){
          flagsAllowed(flags,3);
          if(xml?.crystals.has(line)){
            parameters={parallelCapacitance:number(5),seriesCapacitance:number(6),inductance:number(7),resistance:number(8),showFrequency:!!(flags&2)};
          }else{
            const child=index=>(flags&1?unescapeText(tokens[index]??''):(tokens[index]??'').replace(/_/g,' ')).trim().split(/\s+/).map(Number);
            const [parallel,series,inductor,resistor]=[5,6,7,8].map(child);
            const valid=(fields,min,max)=>fields.length>=min&&fields.length<=max&&fields.every(Number.isFinite);
            if(![parallel,series].every(fields=>valid(fields,3,5)&&[0,4].includes(fields[0])&&(fields[3]??.001)===.001&&(fields[4]??0)===0)||
              !valid(inductor,3,5)||inductor[0]!==0||(inductor[3]??0)!==0||(inductor[4]??0)!==0||
              !valid(resistor,2,2)||resistor[0]!==0)throw new Error('Unsupported crystal equivalent-circuit settings');
            parameters={parallelCapacitance:parallel[1],seriesCapacitance:series[1],inductance:inductor[1],resistance:resistor[1],showFrequency:!!(flags&2)};
            if(parallel[2]||series[2]||inductor[2])diagnostic('warning',line,'RESET_STATE','Crystal internal voltage and current restart at their defaults');
          }
          maxFields=9;
        }
        if(type==='422'){
          flagsAllowed(flags,0);
          parameters={delay:number(5),threshold:number(6,2.5),highVoltage:number(7,5)};
          maxFields=8;
        }
        if(type==='180'){
          flagsAllowed(flags,7);
          const dx=x2-x1,dy=y2-y1,horizontal=dy===0;
          if((!dx&&!dy)||(dx&&dy))throw new Error('Tristate buffer requires horizontal or vertical terminals');
          const snap=value=>legacyGrid*Math.floor((value+legacyGrid/2-1)/legacyGrid);
          const cx=snap(Math.trunc((x1+x2)/2)+(flags&2?1:-1));
          const cy=snap(Math.trunc((y1+y2)/2)+(flags&4?1:-1));
          const sign=flags&1?-1:1;
          record.posts=[{x:x1,y:y1},{x:x2,y:y2},{x:cx-(horizontal?0:16*sign*Math.sign(dy)),y:cy+(horizontal?16*sign*Math.sign(dx):0)}];
          parameters={onResistance:number(5,.1),offResistance:number(6,1e10),pulldownResistance:number(7,0),highVoltage:number(8,5)};
          maxFields=9;
        }
        if(type==='Gyrator'){
          flagsAllowed(flags,24);
          const vertical=!!(flags&8),direction=flags&16?-1:1;
          const dx=x2-x1,dy=y2-y1,length=Math.hypot(dx,dy);
          const width=number(6,vertical?-32:32);
          if(!(vertical?dy:dx)||!width)throw new Error('Invalid gyrator geometry');
          const offset=-Math.sign(vertical?dy:dx)*width*direction/length;
          const start={x:x1,y:y1},end=vertical?{x:x1,y:y2}:{x:x2,y:y1};
          const post=({x,y})=>({x:Math.floor(x+(end.y-start.y)*offset+.48),y:Math.floor(y-(end.x-start.x)*offset+.48)});
          record.posts=[start,end,post(start),post(end)];
          parameters={resistance:number(5,1000)};
          maxFields=7;
        }
        if(type==='r'){flagsAllowed(flags,1);parameters={resistance:number(5)};maxFields=6;}
        if(type==='m'){
          flagsAllowed(flags,0);
          parameters={onResistance:number(5),offResistance:number(6),initialDopedWidth:number(7),totalWidth:number(8),mobility:number(9)};
          if(number(10,0)!==0)diagnostic('warning',line,'RESET_STATE','Memristor current is recalculated from the saved doped width');
          maxFields=11;
        }
        if(type==='175')flagsAllowed(flags,0);
        if(type==='176'){
          flagsAllowed(flags,3);
          if((flags&2)&&tokens[5]!=='default'||!(flags&2)&&(flags&1)&&number(5)!==.805904783)
            throw new Error('Only the default varactor diode model is supported');
          const biasIndex=flags?6:5;
          parameters={capacitance:number(biasIndex+1)};
          if(number(biasIndex)!==0)diagnostic('warning',line,'RESET_STATE','Varactor starts at zero bias');
          maxFields=biasIndex+2;
        }
        if(type==='181'){
          flagsAllowed(flags,0);
          parameters={initialTemperature:tokens[5]==='NaN'?300:number(5),nominalPower:number(6),nominalVoltage:number(7),warmTime:number(8),coolTime:number(9)};
          maxFields=10;
        }
        if(type==='187'){
          flagsAllowed(flags,0);
          parameters={onResistance:number(5),offResistance:number(6),breakdownVoltage:number(7),holdingCurrent:number(8)};
          maxFields=9;
        }
        if(type==='177'||type==='206'){
          const scr=type==='177',firstField=scr?7:5;
          flagsAllowed(flags,scr?1:0);
          parameters={triggerCurrent:number(firstField,.01),holdingCurrent:number(firstField+1,.0082),
            gateResistance:number(firstField+2,scr?50:100)};
          if(!scr&&!['true','false'].includes(tokens[8]))throw new Error('Invalid TRIAC state');
          const hasSavedState=scr?[number(5,0),number(6,0)].some(value=>value!==0):tokens[8]==='true';
          if(hasSavedState)
            diagnostic('warning',line,'RESET_STATE',scr?'SCR starts at zero bias':'TRIAC starts in the off state');
          maxFields=scr?10:9;
          record.posts=thyristorPosts(record,legacyGrid);
        }
        if(type==='203'){
          flagsAllowed(flags,0);
          parameters={onResistance:number(5),offResistance:number(6),breakdownVoltage:number(7),holdingCurrent:number(8)};
          maxFields=9;
        }
        if(type==='c'||type==='209') {
          flagsAllowed(flags,7);parameters={capacitance:number(5),initialVoltage:number(7,1e-3),integration:flags&2?'backwardEuler':'trapezoidal'};
          number(6);
          const hasResistance=type==='c'||!!(flags&4);
          const seriesResistance=hasResistance?number(8,0):0;
          if(seriesResistance!==0)parameters.seriesResistance=seriesResistance;
          maxFields=hasResistance?9:8;
          if(type==='209')parameters.maxReverseVoltage=number(maxFields++);
          diagnostic('warning',line,'RESET_STATE','Capacitor starts at its initial voltage, rather than the saved running voltage');
        }
        if(type==='l') {
          flagsAllowed(flags,3);parameters={inductance:number(5),initialCurrent:number(7,0),integration:flags&2?'backwardEuler':'trapezoidal'};
          number(6);
          const saturationCurrent=number(8,0);
          if(saturationCurrent!==0)parameters.saturationCurrent=saturationCurrent;
          maxFields=9;
          diagnostic('warning',line,'RESET_STATE','Inductor starts at its initial current, rather than the saved running current');
        }
        if(type==='172') {
          flagsAllowed(flags,95);if(![6,7].includes(number(5)))throw new Error('Expected variable-voltage waveform');
          parameters={minVoltage:number(8,0),maxVoltage:number(7,5),voltage:number(6,5),label:tokens.slice(11).join(' ').replace(/%2b/ig,'+')||'Voltage'};maxFields=tokens.length;
        }
        if(type==='170') {
          flagsAllowed(flags,3);
          parameters={minFrequency:number(5),maxFrequency:number(6),amplitude:number(7),sweepTime:number(8),logarithmic:!!(flags&1),bidirectional:!!(flags&2)};
          maxFields=9;
        }
        if(type==='171') {
          flagsAllowed(flags,0);
          parameters={delay:number(5),impedance:number(6)};
          const width=number(7),dx=x2-x1,dy=y2-y1;
          if(!Number.isSafeInteger(width)||width<=0)throw new Error('Invalid transmission line width');
          if((!dx&&!dy)||(dx&&dy))throw new Error('Zero-length or diagonal transmission line layout is not supported');
          if(number(8)!==0)throw new Error('Transmission line losses are not supported');
          // Falstad indexes the two displaced return posts before the signal posts.
          const shiftX=dy?width:0,shiftY=dx?width:0;
          record.posts=[{x:x1+shiftX,y:y1+shiftY},{x:x2+shiftX,y:y2+shiftY},{x:x1,y:y1},{x:x2,y:y2}];
          maxFields=9;
        }
        if(type==='T'||type==='169') {
          const tapped=type==='169';
          flagsAllowed(flags,tapped?3:30);
          parameters={inductance:number(5),ratio:number(6),coupling:number(tapped?10:9,tapped ? .99 : .999),integration:flags&2?'backwardEuler':'trapezoidal'};
          const currents=tapped?[number(7),number(8),number(9,0)]:[number(7),number(8)];
          if(currents.some(current=>current!==0))diagnostic('warning',line,'RESET_STATE','Transformer winding currents start at zero');
          const dx=x2-x1,dy=y2-y1;
          if(tapped){
            if((!dx&&!dy)||(dx&&dy))throw new Error('Zero-length or diagonal tapped transformer layout is not supported');
            const halfWidth=flags&1?32:-32;
            const shiftX=Math.sign(dy)*halfWidth,shiftY=-Math.sign(dx)*halfWidth;
            record.posts=[{x:x1,y:y1},{x:x1+2*shiftX,y:y1+2*shiftY},{x:x2,y:y2},
              {x:x2+shiftX,y:y2+shiftY},{x:x2+2*shiftX,y:y2+2*shiftY}];
          }else{
            const saturationCurrent=number(10,0);
            if(saturationCurrent!==0)parameters.saturationCurrent=saturationCurrent;
            const vertical=!!(flags&8),span=vertical?dy:dx;
            if(!span)throw new Error('Zero-length transformer layout is not supported');
            const width=number(11,vertical?-Math.max(32,Math.abs(dx)):Math.max(32,Math.abs(dy)));
            if(!Number.isSafeInteger(width)||!width)throw new Error('Invalid transformer width');
            const cross=-Math.sign(dy||dx)*width*(flags&16?-1:1)*Math.sign(span);
            const shiftX=vertical?cross:0,shiftY=vertical?0:-cross;
            const end={x:vertical?x1:x2,y:vertical?y2:y1};
            const secondaryStart={x:end.x,y:end.y},secondaryEnd={x:end.x+shiftX,y:end.y+shiftY};
            const reverseSecondary=!!(flags&4);
            if(reverseSecondary)parameters.reverseSecondary=true;
            record.posts=[{x:x1,y:y1},reverseSecondary?secondaryEnd:secondaryStart,{x:x1+shiftX,y:y1+shiftY},reverseSecondary?secondaryStart:secondaryEnd];
          }
          maxFields=tapped?11:12;
        }
        if(type==='200'||type==='201') {
          flagsAllowed(flags,2);
          parameters={carrierFrequency:number(5),signalFrequency:number(6),amplitude:number(7)};
          if(type==='201')parameters.deviation=number(8);
          maxFields=type==='201'?9:8;
        }
        if(type==='211') {
          flagsAllowed(flags,0);
          parameters={duration:number(5),sampleRate:number(6)};
          const label=number(7);
          if(!Number.isSafeInteger(label)||label<0)throw new Error('Invalid audio output number');
          if(label>1)diagnostic('warning',line,'UNSUPPORTED_PRESENTATION','Wires uses its own audio output numbering');
          maxFields=8;
        }
        if(type==='I') {
          flagsAllowed(flags,0);
          parameters={slewRate:number(5,.5),highVoltage:number(6,5)};
          maxFields=7;
        }
        if(type==='173'){
          flagsAllowed(flags,3);
          parameters={mu:number(5),kg1:number(6)};
          const dx=x2-x1,dy=y2-y1;
          if((!dx&&!dy)||(dx&&dy))throw new Error('Zero-length or diagonal triode layout is not supported');
          const ux=Math.sign(dx),uy=Math.sign(dy),side=32*(flags&2?Math.sign(dy||dx):1)*(flags&1?-1:1);
          record.posts=[{x:x2+uy*side,y:y2-ux*side},{x:x1,y:y1},{x:x2-uy*side-ux*16,y:y2+ux*side-uy*16}];
          maxFields=7;
        }
        if(type==='182'||type==='183'){
          flagsAllowed(flags,0);
          parameters={slewRate:number(5,.5),lowerThreshold:number(6,1.66),upperThreshold:number(7,3.33),highVoltage:number(8,5),lowVoltage:number(9,0)};
          maxFields=10;
        }
        if(type==='159'||type==='160'){
          flagsAllowed(flags,31);
          parameters={onResistance:number(5,20),offResistance:number(6,1e10),threshold:number(7,2.5),inverted:!!(flags&1),pulldown:!!(flags&2)};
          const dx=x2-x1,dy=y2-y1;
          if((!dx&&!dy)||(dx&&dy))throw new Error('Zero-length or diagonal analog switch layout is not supported');
          const spdt=type==='160',flipX=!!(flags&4),flipY=!!(flags&8);
          const side=((flipX!==flipY)!==!!(flags&16))?-16:16;
          const shiftX=Math.sign(dy)*side,shiftY=-Math.sign(dx)*side;
          // Match rounding on the native grid for odd-length and flipped controls.
          const controlGrid=(a,b,flip)=>Math.floor((Math.trunc((a+b)/2)+(flip?1:-1)+legacyGrid/2-1)/legacyGrid)*legacyGrid;
          const controlSign=spdt?1:-1;
          const control={x:controlGrid(x1,x2,flipX)+controlSign*shiftX,y:controlGrid(y1,y2,flipY)+controlSign*shiftY};
          record.posts=[{x:x1,y:y1}];
          if(spdt)record.posts.push({x:x2+shiftX,y:y2+shiftY},{x:x2-shiftX,y:y2-shiftY});
          else record.posts.push({x:x2,y:y2});
          record.posts.push(control);
          maxFields=8;
        }
        if(type==='178'){
          flagsAllowed(flags,31);
          if(x1===x2&&y1===y2)throw new Error('Zero-length relay layout is not supported');
          const onCurrent=number(10);
          parameters={poleCount:number(5),inductance:number(6),initialCoilCurrent:number(7),onResistance:number(8),
            offResistance:number(9),onCurrent,coilResistance:number(11),offCurrent:number(12,onCurrent),
            switchingTime:number(13,0),initialPosition:number(14,0),coilStyle:flags&1?2:flags&4?0:1,
            showBox:!!(flags&2),pulldown:!!(flags&16)};
          maxFields=15;
        }
        if(type==='179'){
          flagsAllowed(flags,1|1024|2048|4096|8192);
          const gainIndex=flags&8192?6:5;
          if(flags&8192)number(5);
          parameters={gain:number(gainIndex)};
          maxFields=gainIndex+1;
        }
        if(type==='165'){
          flagsAllowed(flags,1|2|4|8|1024|2048|4096|8192);
          const stateIndex=flags&8192?6:5;
          if(flags&8192)number(5);
          parameters={resetPin:!!(flags&2)||!!(flags&4),groundPin:!!(flags&4),pinNumbers:!!(flags&8),initialOutputVoltage:number(stateIndex)};
          maxFields=stateIndex+1;
        }
        if(Catalog.flipFlopKind(kind)){
          const jk=type==='156';
          flagsAllowed(flags,1|2|4|1024|2048|4096|8192|(type==='193'?0:8));
          const customVoltage=!!(flags&8192),highVoltage=customVoltage?number(5):5;
          maxFields=customVoltage?7:6;
          parameters=Catalog.flipFlopParameters(kind,{highVoltage,initialState:number(maxFields-1)>highVoltage/2,
            ...(jk?{positiveEdge:!!(flags&4)}:{setPin:!!(flags&4)}),resetPin:!!(flags&2),...(type==='193'?{}:{invertReset:!!(flags&8)})});
        }
        if(Catalog.displayChipKind(kind)&&type!=='ins'){
          flagsAllowed(flags,1|1024|2048|4096|(type==='405'?0:8192));
          const custom=!!(flags&8192),first=custom?6:5,highVoltage=custom?number(5):5;
          if(type==='419'){
            const bitCount=number(first,4);
            parameters={mode:number(first+1,0),...(bitCount===4?{}:{bitCount}),...(highVoltage===5?{}:{highVoltage}),
              ...(xml?.bitOrders.get(line)===1?{lsbFirst:true}:{})};
          }else if(type==='405'){
            parameters={columns:number(5,8),rows:number(6,8)};
          }else{
            parameters={segments:number(first,7),extra:number(first+1,0),diodeDirection:number(first+2,0),highVoltage};
          }
          Catalog.validateOutput({kind,parameters});
          maxFields=first+(type==='157'?3:2);
        }
        if(Catalog.gateKind(kind)) {
          flagsAllowed(flags,7);
          const inputCount=number(5),initialOutputVoltage=number(6);
          parameters=Catalog.validateGateParameters({
            inputCount,highVoltage:number(7,5),propagationDelay:number(8,0),
            schmittInputs:!!(flags&2),invertInputs:!!(flags&4),
            ...(initialOutputVoltage!==0?{initialOutputVoltage}:{}),
          });
          const dx=x2-x1,dy=y2-y1;
          if((!dx&&!dy)||(dx&&dy))throw new Error('Zero-length or diagonal logic gate layout is not supported');
          const spacing=flags&1?.5:1;
          record.posts=Catalog.gateOffsets(inputCount).map(offset=>({
            x:x1+Math.sign(dy)*offset*spacing,y:y1-Math.sign(dx)*offset*spacing,
          }));
          record.posts.push({x:x2,y:y2});
          maxFields=9;
        }
        if(type==='p') {
          flagsAllowed(flags,3);
          const mode=number(5,0),scale=number(6,0);
          if(!Number.isInteger(mode)||mode<0||mode>5)throw new Error('Unsupported voltmeter reading mode');
          if(!Number.isInteger(scale)||scale<0||scale>3)throw new Error('Unsupported voltmeter scale');
          parameters={mode,scale,resistance:number(7,0),showVoltage:!!(flags&1),circleSymbol:!!(flags&2)};
          maxFields=8;
        }
        if(type==='370'){
          flagsAllowed(flags,3);
          parameters={mode:number(5),scale:number(6,0),circleSymbol:!!(flags&2)};
          if(!(flags&1))diagnostic('warning',line,'UNSUPPORTED_PRESENTATION','Wires shows the ammeter reading');
          maxFields=7;
        }
        if(type==='368'){
          flagsAllowed(flags,1);
          if((flags&1)&&!tokens[6])throw new Error('Missing test point label');
          parameters={mode:number(5),label:flags&1?unescapeText(tokens[6]):'TP'};
          maxFields=flags&1?7:6;
        }
        if(type==='174') {
          flagsAllowed(flags,7);parameters={resistance:number(5),position:number(6),label:tokens.slice(7).join(' ')||'Resistance'};maxFields=tokens.length;
          const dx=x2-x1,dy=y2-y1;let end,offset;
          if((Math.abs(dx)>Math.abs(dy))!==!!(flags&2)){
            end={x:x1+2*legacyGrid*Math.sign(dx)*Math.ceil(Math.abs(dx)/(2*legacyGrid)),y:y1};offset=dx<0?dy:-dy;
          }else{end={x:x1,y:y1+2*legacyGrid*Math.sign(dy)*Math.ceil(Math.abs(dy)/(2*legacyGrid))};offset=dy>0?dx:-dx;}
          if(!offset)offset=flags&4?-legacyGrid:legacyGrid;
          const length=Math.hypot(end.x-x1,end.y-y1);if(!length)throw new Error('Zero-length potentiometer');
          record.posts=[{x:x1,y:y1},end,{x:(x1+end.x)/2+offset*(end.y-y1)/length,y:(y1+end.y)/2-offset*(end.x-x1)/length}];
        }
        if(type==='430'){
          flagsAllowed(flags,6);
          if(!['true','false'].includes(tokens[6]))throw new Error('Invalid crossover switch momentary state');
          const position=tokens[5]==='true'?1:tokens[5]==='false'?0:number(5);
          const xmlSwitch=xml?.switchProperties.get(line);
          parameters=Catalog.validateSwitchParameters(kind,{position,momentary:tokens[6]==='true',iecSymbol:!!(flags&2),
            onResistance:xmlSwitch?.resistance??0,linkLabel:xmlSwitch?.label??(flags&4?unescapeText(tokens[7]??''):'')});
          maxFields=flags&4?8:7;
          const dx=x2-x1,dy=y2-y1;
          if((!dx&&!dy)||(dx&&dy))throw new Error('Crossover switch requires horizontal or vertical terminals');
          const ux=Math.sign(dx),uy=Math.sign(dy);
          record.posts=[{x:x1,y:y1},{x:x2+48*ux+16*uy,y:y2+48*uy-16*ux},
            {x:x1-48*uy,y:y1+48*ux},{x:x2+48*ux-64*uy,y:y2+48*uy+64*ux}];
        }
        if(type==='S') {
          flagsAllowed(flags,3);if(!['true','false'].includes(tokens[6]))throw new Error('Invalid SPDT momentary state');
          const oldFormat=tokens.length===10&&tokens[8]==='false'&&tokens[9]==='0';
          if(!oldFormat&&number(8,2)!==2)throw new Error('Only two-throw switches are supported by this importer');
          const position=tokens[5]==='true'?1:tokens[5]==='false'?0:number(5);
          parameters={position,momentary:tokens[6]==='true',group:number(7,0),throwCount:2,centerOff:!!(flags&1)};maxFields=oldFormat?10:9;
          const length=Math.hypot(x2-x1,y2-y1);if(!length)throw new Error('Zero-length SPDT switch');
          const dx=16*(y2-y1)/length,dy=-16*(x2-x1)/length;
          record.posts=[{x:x1,y:y1},{x:x2+dx,y:y2+dy},{x:x2-dx,y:y2-dy}];
          if(x1!==x2&&y1!==y2)throw new Error('Diagonal SPDT switch geometry is not supported');
        }
        if(type==='i'){flagsAllowed(flags,1);const current=number(5,.01);parameters={current:current===0?.01:current,maxVoltage:number(6,0)};maxFields=7;}
        if(type==='O'){flagsAllowed(flags,3);parameters={showVoltage:!!(flags&1)};number(5,0);maxFields=6;}
        if(type==='L') {
          flagsAllowed(flags,3);const state=tokens[5]==='true'?0:tokens[5]==='false'?1:number(5);
          if(!['true','false'].includes(tokens[6]))throw new Error('Invalid logic input momentary state');
          parameters={state,highVoltage:number(7,5),lowVoltage:number(8,0),mode:flags&1?'ternary':flags&2?'numeric':'logic',...(tokens[6]==='true'?{momentary:true}:{})};maxFields=9;
        }
        if(type==='M'){flagsAllowed(flags,7);parameters={threshold:number(5,2.5),mode:flags&1?'ternary':flags&2?'numeric':'logic',pulldown:!!(flags&4)};maxFields=6;}
        if(Catalog.diodeKind(kind)) {
          flagsAllowed(flags,3);
          const next=flags?6:5;
          if(flags&2){
            if(!tokens[5])throw new Error('Missing diode model');
            const name=unescapeText(tokens[5]);
            parameters={model:name==='old-default-led'?{...oldLedModel}:Object.hasOwn(Presets.diodes,name)?{...Presets.diodes[name]}:name};
          }else {
            const drop=flags&1?number(5,.805904783):kind==='led'?2.1024259:.805904783;
            parameters={model:diodeModel(drop,kind==='zener'?number(next):0,line)};
          }
          if(kind==='led')Object.assign(parameters,{red:number(next),green:number(next+1),blue:number(next+2),maxCurrent:number(next+3,.01)});
          parameters=Catalog.validateDiodeParameters(kind,parameters);
          maxFields=next+(kind==='led'?4:kind==='zener'&&!(flags&2)?1:0);
        }
        if(type==='a') {
          flagsAllowed(flags,15);
          parameters={maxOutput:number(5,15),minOutput:number(6,-15),gain:flags&8?number(10):flags&4?1000:100000};
          maxFields=11;
          if(x1===x2&&y1===y2||x1!==x2&&y1!==y2)throw new Error('Zero-length or diagonal op-amp layout is not supported');
          const length=Math.hypot(x2-x1,y2-y1),sign=x1===x2?Math.sign(y2-y1):Math.sign(x2-x1);
          const hs=(flags&2?8:16)*sign*(flags&1?-1:1);
          record.posts=[{x:x1+hs*(y2-y1)/length,y:y1-hs*(x2-x1)/length},{x:x1-hs*(y2-y1)/length,y:y1+hs*(x2-x1)/length},{x:x2,y:y2}];
        }
        if(type==='t') {
          flagsAllowed(flags,3);
          const polarity=number(5);
          if(![1,-1].includes(polarity))throw new Error('Invalid transistor polarity');
          kind=polarity===1?'npn':'pnp';
          const model=unescapeText(tokens[9]??'default');
          parameters={beta:number(8,100),model,drawCircle:!!(flags&2)};
          maxFields=10;
          if(number(6,0)!==0||number(7,0)!==0)diagnostic('warning',line,'RESET_STATE','The simulator recalculates transistor junction voltages on startup');
          const dx=x2-x1,dy=y2-y1;
          if((!dx&&!dy)||(dx&&dy))throw new Error('Zero-length or diagonal transistor layout is not supported');
          // Falstad uses the second handle as the midpoint of collector and emitter.
          const side=16*polarity*(flags&1?-1:1);
          record.posts=[{x:x1,y:y1},{x:x2+(dy?side:0),y:y2-(dx?side:0)},{x:x2-(dy?side:0),y:y2+(dx?side:0)}];
        }
        if(type==='f'||type==='j') {
          const mosfet=type==='f',pChannel=!!(flags&1);
          flagsAllowed(flags,mosfet?255:3);
          kind=mosfet?(pChannel?'pmos':'nmos'):(pChannel?'pjfet':'njfet');
          parameters={threshold:number(5,mosfet?1.5:-4),beta:number(6,mosfet ? .02 : .00125)};
          if(!(parameters.beta>0)||!Number.isFinite(1/parameters.beta))throw new Error('Invalid FET beta');
          if(mosfet)Object.assign(parameters,{
            bodyDiode:!!(flags&32),bodyTerminal:!!(flags&64),showBulk:!(flags&16),
            digitalSymbol:!!(flags&4),showBodyDiode:!!(flags&128),swapTerminals:!!(flags&8),
          });
          if(flags&2)diagnostic('warning',line,'UNSUPPORTED_PRESENTATION','The FET threshold readout is available in properties');
          const dx=x2-x1,dy=y2-y1;
          if((!dx&&!dy)||(dx&&dy))throw new Error('Zero-length or diagonal FET layout is not supported');
          // Match native post indices 1 and 2, including their polarity-specific
          // electrical roles. Rotation and mirroring affect artwork separately.
          const side=parameters.swapTerminals?-16:16;
          record.posts=[{x:x1,y:y1},{x:x2-(dy?side:0),y:y2+(dx?side:0)},{x:x2+(dy?side:0),y:y2-(dx?side:0)}];
          if(mosfet&&Catalog.activeBody(parameters))record.posts.push({x:x2,y:y2});
          maxFields=7;
        }
        if(type==='427'){
          flagsAllowed(flags,0);
          parameters={statorResistance:number(5),rotorResistance:number(6),statorInductance:number(7),
            rotorInductance:number(8),mutualInductance:number(9),friction:number(10),inertia:number(11,1)};
          const dx=x2-x1,dy=y2-y1;
          if((!dx&&!dy)||(dx&&dy))throw new Error('Expected an orthogonal three-phase motor layout');
          // Native post pairs are U1/U2, V1/V2 and W1/W2. The far side is crossed.
          const across=dx?{x:0,y:-32*Math.sign(dx)}:{x:-32*Math.sign(dy),y:0};
          record.posts=[1,0,-1].flatMap(offset=>[
            {x:x1+offset*across.x,y:y1+offset*across.y},
            {x:x2-offset*across.x,y:y2-offset*across.y},
          ]);
          maxFields=12;
        }
        if(type==='g'){flagsAllowed(flags,1);number(5,0);maxFields=6;}
        if(type==='s') {
          flagsAllowed(flags,7);const position=tokens[5]==='true'?1:tokens[5]==='false'?0:number(5);
          if(![0,1].includes(position)||!['true','false'].includes(tokens[6]))throw new Error('Unsupported switch state');
          kind=tokens[6]==='true'?'pushSwitch':'switch';parameters=kind==='pushSwitch'?{normallyClosed:position===0}:{closed:position===0};
          if(flags&2)parameters.iecSymbol=true;
          if(flags&4)parameters.linkLabel=unescapeText(tokens[7]??'');
          maxFields=flags&4?8:7;
        }
        if(['v','R','n','A'].includes(type)) {
          flagsAllowed(flags,31|64);
          const code=number(5,0),frequency=number(6,40),amplitude=number(7,5),offset=number(8,0);
          const phase=flags&2?Math.PI/2:number(9,0);
          if(type==='n'||type==='R'&&code===6){
            kind='noiseSource';parameters={amplitude,offset};
          }else if(type!=='A'){
            const waveformKind=['dc','sine','square','triangle','sawtooth','pulse'][code];
            if(!waveformKind)throw new Error(`Unsupported waveform ${code}`);
            const waveform=code===0?{kind:'dc',voltage:amplitude+offset}:{kind:waveformKind,frequency,amplitude,offset,phase};
            if(code===0&&offset===0&&['R','v'].includes(type))record.adjustableVoltage=true;
            if(code===1&&amplitude<0){record.invertedSine=true;waveform.amplitude=-amplitude;waveform.phase=phase+Math.PI;}
            if(code===2||code===5)waveform.dutyCycle=code===5&&!(flags&4)?1/(2*Math.PI):number(10,.5);
            parameters={waveform};
          }
          maxFields=11;
        }
        if(tokens.length>maxFields)throw new Error('Unexpected fields (unsupported record variant)');
        const pins=Catalog.componentModel({kind,parameters}).postOrder;
        if(pins.length===2&&x1===x2&&y1===y2&&kind!=='subcircuit'&&!Catalog.controlledSourceKind(kind)&&!Catalog.displayChipKind(kind))
          throw new Error('Zero-length component layout is not supported');
        records.push({...record,kind,parameters,pins});
      }catch(error){diagnostic('error',line,'UNSUPPORTED_OR_INVALID_RECORD',error.message);}
    }
    for(const record of records)if(record.type==='t'){
      const name=record.parameters.model;
      if(transistorModels.has(name))record.parameters.model=transistorModels.get(name);
      else if(!Catalog.transistorModels.includes(name))
        diagnostic('error',record.line,'UNSUPPORTED_OR_INVALID_RECORD',`Unknown transistor model ${name}`);
    }
    if(!records.some(r=>r.kind||Object.hasOwn(drawingKinds,r.type))&&(!header||records.some(r=>r.type!=='403')))diagnostic('error',0,'EMPTY_CIRCUIT','No supported components found');
    if(diagnostics.some(d=>d.severity==='error'))return {document:null,diagnostics};
    // Use one scale for the circuit and snap the artwork independently. An odd
    // source coordinate should not force every symbol and wire farther apart.
    let scale=Catalog.grid/legacyGrid;
    for(const r of records) {
      if(!r.kind)continue;
      const component={id:`c${r.line}`,kind:r.kind,modelVersion:1,parameters:r.parameters};
      r.component=component;
      r.symbol=symbolLayout(r,component);
      scale=Math.max(scale,r.symbol.minScale||0);
    }
    const position=({x,y})=>({x:Geometry.snap(x*scale),y:Geometry.snap(y*scale)});
    const points=new Map();
    const numbered=new Map();
    function junction({x,y},nodes) {
      // Junction identity comes from the original posts, before grid snapping.
      const number=nodes?.join(' ');
      const key=number===undefined?`${x},${y}`:`${x},${y}:${number}`;
      if(points.has(key))return points.get(key);
      const id=`j${points.size+1}`,ref={kind:'junction',junctionId:id};points.set(key,ref);
      doc.electrical.junctions.push({id});doc.layout.junctions[id]=position({x,y});return ref;
    }
    function wire(from,to,bends=[]) {
      const id=`w${doc.electrical.wires.length+1}`;doc.electrical.wires.push({id,from,to});doc.layout.wires[id]={bends};
      return id;
    }
    function numberedJunction(point,nodes){
      const ref=junction(point,nodes),key=nodes.join(' ');
      if(!numbered.has(key))numbered.set(key,new Set());
      numbered.get(key).add(ref);
      return ref;
    }
    function addInternalComponent(id,kind,parameters,x,y,pinId,target){
      doc.electrical.components.push({id,kind,modelVersion:1,parameters});
      doc.layout.components[id]={x,y,rotation:0,mirror:false};
      if(target)wire({kind:'pin',componentId:id,pinId},target);
    }
    for(const r of records) {
      if(r.type==='403')continue;
      const start={x:r.x1,y:r.y1};
      const numbers=xml?.nodeNumbers.get(r.line);
      if(r.type==='w'){
        const end={x:r.x2,y:r.y2};
        if(!options.ports){
          r.voltageTarget=junction(start);
          r.wireId=wire(r.voltageTarget,junction(end),r.bends?.map(position));
        }else if(numbers?.length&&numbers.length%2===0){
          const width=numbers.length/2,first=numbers.slice(0,width),last=numbers.slice(width);
          if(first.some((node,i)=>node!==last[i])){
            diagnostic('error',r.line,'INVALID_DOCUMENT','Subcircuit wire ends have different node numbers');continue;
          }
          r.voltageTarget=numberedJunction(start,first);
          const target=numberedJunction(end,last);
          if(r.voltageTarget!==target)r.wireId=wire(r.voltageTarget,target,r.bends?.map(position));
        }else diagnostic('error',r.line,'INVALID_DOCUMENT','Missing or invalid subcircuit wire node numbers');
        if(r.wireId){
          const layout=doc.layout.wires[r.wireId];
          if(r.flags&1)layout.showCurrent=true;
          if(r.flags&2)layout.showVoltage=true;
          if(r.flags&4)layout.showBusValue=true;
          if(r.flags&8)layout.showBusHex=true;
        }
        continue;
      }
      if(r.type==='x'){
        const fontSize=Math.max(8,Math.min(300,r.size*scale));
        (doc.layout.drawings??=[]).push({
          id:`d${r.line}`,kind:'text',text:r.text,points:[{x:r.x1*scale,y:r.y1*scale-fontSize}],
          fill:'currentColor',stroke:'none',strokeWidth:0,strokeStyle:'solid',fontSize,
          ...(r.flags&2?{overline:true}:{}),
        });
        continue;
      }
      if(r.type==='b'||r.type==='423'){
        const end={x:r.x2,y:r.y2},box=r.type==='b';
        const corners=box?[start,{x:end.x,y:start.y},end,{x:start.x,y:end.y}]:[start,end];
        (doc.layout.drawings??=[]).push({
          id:`d${r.line}`,kind:drawingKinds[r.type],points:corners.map(({x,y})=>({x:x*scale,y:y*scale})),
          fill:'none',stroke:'#808080',strokeWidth:Math.min(50,2*scale),strokeStyle:box?'dashed':'solid',
        });
        continue;
      }
      const {id}=r.component;
      doc.electrical.components.push(r.component);
      const {anchor,offsets,rotation,mirror,originOffset,posts=[start],along,across,postAxes}=r.symbol;
      const center=position(anchor);
      const [dx,dy]=Geometry.rotateOffset(...originOffset,rotation);
      const pose={x:center.x-dx,y:center.y-dy,rotation,mirror};
      doc.layout.components[id]=pose;
      const widths=r.pins.map(pinId=>Catalog.pinWidth(r.component,pinId));
      if(options.ports&&r.kind==='labeledNode'&&numbers?.length)widths[0]=numbers.length;
      if(options.ports&&r.kind==='ground'&&!numbers)widths[0]=0;
      if(options.ports&&(numbers?.length??0)!==widths.reduce((sum,width)=>sum+width,0)){
        diagnostic('error',r.line,'INVALID_DOCUMENT','Subcircuit node count does not match component pins');continue;
      }
      let numberOffset=0;
      for(const [index,pinId] of r.pins.entries()) {
        const from={kind:'pin',componentId:id,pinId};
        const width=widths[index];
        if(options.ports&&!width)continue;
        const nodes=numbers?.slice(numberOffset,numberOffset+width);
        // Grouped ROM and parallel-load counter posts are stored MSB first.
        if(width>1&&['rom','loadCounter'].includes(r.kind))nodes?.reverse();
        const to=options.ports?numberedJunction(posts[index],nodes):junction(posts[index]);
        numberOffset+=width;
        const [x,y]=offsets[pinId];
        const [rx,ry]=Geometry.rotateOffset(mirror?-x:x,y,rotation);
        const pin={x:pose.x+rx,y:pose.y+ry},post=doc.layout.junctions[to.junctionId];
        const bends=[];
        const branch=pinId==='control'&&(r.type==='159'||r.type==='160')||pinId==='enable'&&r.type==='180'||pinId==='gate'&&(r.type==='177'||r.type==='206');
        const axis=postAxes?.[index]??(branch?across:along),cross=axis===along?across:along;
        if(axis&&pin[axis]!==post[axis]&&pin[cross]!==post[cross]) {
          const turn=r.pins.length===2?post[axis]:Geometry.snap(midpoint(pin,post)[axis]);
          const firstTurn=turn===pin[axis]?post[axis]:turn;
          bends.push({...pin,[axis]:firstTurn});
          if(firstTurn!==post[axis])bends.push({...post,[axis]:firstTurn});
        }
        wire(from,to,bends);
      }
    }
    if(diagnostics.some(d=>d.severity==='error'))return {document:null,diagnostics};
    const terminals=[];
    if(options.ports){
      const union=new Map();
      function root(ref){
        const key=Geometry.referenceKey(ref);
        if(!union.has(key))union.set(key,{parent:null});
        let node=union.get(key);
        while(node.parent)node=node.parent;
        return node;
      }
      for(const {from,to} of doc.electrical.wires){
        const a=root(from),b=root(to);
        if(a!==b)b.parent=a;
      }
      const terminal=nodes=>{
        const key=nodes.join(' ');
        if(!numbered.has(key))return numberedJunction({x:0,y:0},nodes);
        return numbered.get(key).values().next().value;
      };
      const labels=new Map();
      for(const r of records.filter(record=>record.kind==='labeledNode')){
        const name=r.parameters.name;
        if(!labels.has(name))labels.set(name,[]);
        labels.get(name).push({id:r.component.id,nodes:xml.nodeNumbers.get(r.line).join(' ')});
      }
      for(const [i,port] of options.ports.entries()){
        const matching=labels.get(port.label)?.find(label=>label.nodes===port.nodes.join(' ')&&!terminals.includes(label.id));
        if(matching){
          doc.electrical.components.find(component=>component.id===matching.id).parameters.scope='hierarchical';
          terminals.push(matching.id);
          continue;
        }
        const target=terminal(port.nodes),{x,y}=doc.layout.junctions[target.junctionId];
        let name=port.label;
        for(let suffix=1;labels.has(name);suffix++)name=`${port.label.slice(0,68)} (${suffix})`;
        const id=`port-${i}`;
        labels.set(name,[{id,nodes:port.nodes.join(' ')}]);
        addInternalComponent(id,'labeledNode',{name,scope:'hierarchical'},x+150,y,'in',target);
        terminals.push(id);
      }
      let splitter=0;
      for(const [key,refs] of numbered){
        const nodes=key.split(' ').map(Number);
        const first=refs.values().next().value,representative=root(first);
        for(const ref of refs){
          const group=root(ref);
          if(group!==representative){wire(first,ref);group.parent=representative;}
        }
        const {x,y}=doc.layout.junctions[first.junctionId];
        if(nodes.length===1&&nodes[0]===0)addInternalComponent('subcircuit-ground','ground',{},x,y,'g',first);
        if(nodes.length===1)continue;
        const id=`split-bus-${++splitter}`;
        addInternalComponent(id,'busSplitter',{bits:nodes.length},x+150,y,'bus',first);
        for(const [bit,node] of nodes.entries())wire({kind:'pin',componentId:id,pinId:`B${bit}`},terminal([node]));
      }
    }
    // Match Falstad's implicit first-source ground rule explicitly, since Wires
    // compiles components to private coordinates rather than original posts.
    if(!options.ports&&!records.some(r=>['ground','voltageRail','variableVoltage','noiseSource','antennaSource'].includes(r.kind))) {
      const source=records.find(r=>r.kind==='voltageSource');
      if(source) {
        const id='implicit-ground';doc.electrical.components.push({id,kind:'ground',modelVersion:1,parameters:{}});
        const post={x:source.x1,y:source.y1};
        doc.layout.components[id]={...position(post),rotation:0,mirror:false};
        wire({kind:'pin',componentId:id,pinId:'g'},junction(post));
      }
    }
    Scopes.restore(doc,records,scopes,scale,(line,code,message)=>diagnostic('warning',line,code,message));
    restoreAdjustables(doc,records,adjustables,diagnostic);
    try {Document.validate(doc);}catch(error){diagnostic('error',0,'INVALID_DOCUMENT',error.message);return {document:null,diagnostics};}
    return {document:doc,diagnostics,...(options.ports?{terminals}:{})};
  }
  function builtinSubcircuit(name){
    const source=builtinModels(),model=source.models.get(name);
    if(!model)throw new Error(`Unknown preset ${name}`);
    return importSubcircuit({model,state:[]},source,{remaining:50000,stack:[],legacy:source},{timeStep:5e-6},()=>{});
  }
  const api=Object.freeze({importText,builtinSubcircuit});registry.falstad=api;
  if(typeof module==='object'&&module.exports)module.exports=api;
})();
