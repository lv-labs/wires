import {catalog, document, editing} from '../packages/circuit-core/index.mjs';

const pin = (componentId, pinId) => ({kind:'pin',componentId,pinId});
const place = (editor, subcircuit, x, y) => editor.execute({type:'addComponent',kind:'subcircuit',x,y,rotation:0,subcircuit});

export function inspectionFixture(kind) {
  const digital = kind === 'digital';
  const stage = catalog.createSubcircuitParameters(digital ? 'Inverter stage' : 'Divider stage');
  const inner = editing.create(stage.circuit);
  let device, outputPin;
  if (digital) {
    device = inner.addComponent('inverter', 300, 0);
    outputPin = 'out';
    inner.connect(pin('port-1','in'), pin(device,'input'));
    inner.connect(pin(device,outputPin), pin('port-2','in'));
  } else {
    const upper = inner.addComponent('resistor', 200, 0);
    device = inner.addComponent('resistor', 450, 200, 90);
    outputPin = 'a';
    const ground = inner.addComponent('ground', 450, 350);
    inner.connect(pin('port-1','in'), pin(upper,'a'));
    inner.connect(pin(upper,'b'), pin(device,outputPin));
    inner.connect(pin(device,outputPin), pin('port-2','in'));
    inner.connect(pin(device,'b'), pin(ground,'g'));
  }
  const wrapper = catalog.createSubcircuitParameters('Module');
  const outer = editing.create(wrapper.circuit);
  const nested = place(outer, {...stage,circuit:inner.document}, 300, 0);
  outer.connect(pin('port-1','in'), pin(nested,'p0'));
  outer.connect(pin(nested,'p1'), pin('port-2','in'));

  const root = editing.create({...document.empty(),title:digital?'Digital inspection':'Analog inspection'});
  const modelId = root.execute({type:'defineSubcircuit',parameters:{...wrapper,circuit:outer.document}});
  const model = document.subcircuitLink(root.document.subcircuitModels[0]);
  const high = place(root, model, 400, 100), low = place(root, model, 400, 500);
  const highRail = root.addComponent('voltageRail', 0, 100), lowRail = root.addComponent('voltageRail', 0, 500);
  for (const [rail, instance, voltage] of [[highRail,high,digital?5:6],[lowRail,low,digital?0:2]]) {
    root.execute({type:'setParameters',componentId:rail,parameters:{waveform:{kind:'dc',voltage}}});
    root.connect(pin(rail,'p'), pin(instance,'p0'));
  }
  root.transaction('Add parent scope trace', draft => {
    draft.probes.push({id:'parent',kind:'voltage',positive:pin(highRail,'p'),reference:'ground',label:'Parent input'});
    draft.layout.scopes = {version:1,open:true,height:260,assignments:{},activeTraces:{},panes:{}};
  });
  const wire = inner.document.electrical.wires.find(wire => wire.to.componentId==='port-2');
  return {root,modelId,high,low,nested,device,outputPin,wire:wire.id};
}
