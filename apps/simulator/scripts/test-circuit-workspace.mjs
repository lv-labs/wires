import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {runInNewContext} from 'node:vm'
import { createServer } from 'vite'
import { createEngine } from '../../../tools/engine_node_runtime.mjs'
import { inspectionFixture } from '../../../tools/subcircuit_inspection_fixtures.mjs'

class Storage {
  data = new Map()
  get length() { return this.data.size }
  key(index) { return [...this.data.keys()][index] ?? null }
  getItem(key) { return this.data.get(key) ?? null }
  setItem(key, value) { this.data.set(key, String(value)) }
  removeItem(key) { this.data.delete(key) }
  clear() { this.data.clear() }
}
globalThis.localStorage = new Storage()
globalThis.sessionStorage = new Storage()
globalThis.location = { href: 'https://wires.example/editor?test=1' }
let queue = Promise.resolve()
Object.defineProperty(navigator, 'locks', { configurable: true, value: {
  request(_name, callback) {
    const result = queue.then(callback)
    queue = result.catch(() => {})
    return result
  },
} })
const server = await createServer({ server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom' })
try {
  const w = await server.ssrLoadModule('/src/editor/circuitWorkspace.ts')
  const original = { title: 'Original', content: 'Ω 🔋' }
  localStorage.setItem('circuit-editor-prototype.v1', JSON.stringify(original))
  const first = w.startWorkspace({ title: 'Blank' }, false)
  assert.equal(first.document.title, 'Blank', 'Legacy work must not replace a fresh tab’s blank sheet')
  assert.equal(w.listEntries('draft').length, 1, 'Legacy autosave is retained for recovery')
  assert.equal(w.startWorkspace({ title: 'Blank' }, false).document.title, 'Blank', 'Repeated initialization does not consume recovery work')
  w.writeEntry('draft', { id: first.id, document: original, updated: 1, revision: 'draft-1' })
  w.rememberDraft(first.id)
  const reload = w.startWorkspace({ title: 'Blank' }, true)
  const duplicate = w.startWorkspace({ title: 'Blank' }, false)
  assert.deepEqual(reload.document, original)
  assert.equal(reload.id, first.id, 'Refresh resumes the same recovery slot')
  assert.notEqual(reload.id, duplicate.id, 'Duplicated tabs never share a draft write slot')
  const count = w.listEntries('draft').length
  w.writeEntry('draft', { id: reload.id, document: { title: 'Edited' }, updated: 2, revision: 'draft-2' })
  assert.equal(w.listEntries('draft').length, count, 'Refresh and edits update the existing draft instead of accumulating versions')
  w.writeEntry('draft', { id: duplicate.id, document: original, updated: 3, revision: 'draft-3' })
  assert.equal(w.readEntry('draft', first.id).document.title, 'Edited', 'A duplicate tab cannot overwrite the original')
  sessionStorage.clear()
  assert.equal(w.startWorkspace({ title: 'Blank' }, false).document.title, 'Blank', 'New tabs do not consume another tab’s draft')
  const saved = { id: 'old-library', document: original, updated: 4, revision: 'old-save' }
  w.writeEntry('circuit', saved)
  w.startWorkspace({ title: 'Blank' }, false)
  assert.deepEqual(w.readEntry('draft', 'library-old-library').document, original, 'Previous library work is preserved through recovery')
  await w.removeEntry('draft', 'library-old-library')
  w.startWorkspace({ title: 'Blank' }, false)
  assert.equal(w.readEntry('draft', 'library-old-library'), null, 'Discarded migrated work is not reimported')
  const url = await w.circuitLink(original)
  assert.deepEqual(await w.readCircuitLink(new URL(url).hash), original, 'Compressed snapshot links preserve Unicode and data')
  const originalFetch = globalThis.fetch
  try {
    globalThis.fetch = async (endpoint, options) => {
      assert.equal(endpoint, 'https://go.lv-labs.com/api/wires')
      assert.equal(options.method, 'POST')
      assert.equal(options.body.get('url'), url, 'Shortener receives the entire snapshot fragment')
      assert.ok(options.signal instanceof AbortSignal)
      return new Response('https://go.lv-labs.com/abc123\n', { status: 201 })
    }
    assert.equal(await w.shortenCircuitLink(url), 'https://go.lv-labs.com/abc123')
    globalThis.fetch = async () => new Response('Forbidden', { status: 403 })
    await assert.rejects(w.shortenCircuitLink(url), /Could not shorten/)
    for (const invalid of ['https://other.example/abc', 'javascript:alert(1)', '', 'https://go.lv-labs.com/', 'https://user@go.lv-labs.com/abc']) {
      globalThis.fetch = async () => new Response(invalid)
      await assert.rejects(w.shortenCircuitLink(url))
    }
    globalThis.fetch = async (_endpoint, { signal }) => {
      signal.throwIfAborted()
      throw new TypeError('Network unavailable')
    }
    await assert.rejects(w.shortenCircuitLink(url), /Network unavailable/)
    const cancelled = new AbortController()
    cancelled.abort()
    await assert.rejects(w.shortenCircuitLink(url, cancelled.signal), { name: 'AbortError' })
  } finally {
    globalThis.fetch = originalFetch
  }
  assert.equal(await w.readCircuitLink('#unrelated'), null)
  await assert.rejects(w.readCircuitLink('#circuit=v1.invalid'))
  const {readFalstadCircuitLink}=await server.ssrLoadModule('/src/editor/falstadLink.ts')
  const {prepareFalstadImport,commitFalstadImport,circuitEditingOptions}=await server.ssrLoadModule('/src/editor/circuitImport.ts')
  const {core}=await server.ssrLoadModule('/src/editor/core.ts')
  const sheets = await server.ssrLoadModule('/src/editor/sheetLibrary.ts')
  const {root: sheetSource, high, nested, device} = inspectionFixture('analog')
  const pin = (componentId, pinId) => ({ kind: 'pin', componentId, pinId })
  const external = sheetSource.addComponent('hierarchicalLabel', 1600, 0)
  sheetSource.execute({ type: 'setParameters', componentId: external, parameters: { name: 'DATA' } })
  const bus = sheetSource.addComponent('busInput', 1200, 0)
  sheetSource.execute({ type: 'setParameters', componentId: bus, parameters: { bits: 4 } })
  sheetSource.connect(pin(external, 'in'), pin(bus, 'bus'))
  const local = sheetSource.addComponent('localLabel', 1600, 300)
  sheetSource.execute({ type: 'setParameters', componentId: local, parameters: { name: 'KEEP_LOCAL' } })
  const sheetDocument = sheetSource.document
  const importedSheet = await sheets.sheetFromFile(new File([JSON.stringify(sheetDocument)], 'sheet.json'))
  assert.deepEqual(await sheets.sheetFromLink(await w.circuitLink(sheetDocument)), importedSheet)
  assert.deepEqual(importedSheet.circuit, sheetDocument)
  assert.deepEqual(importedSheet.ports.map(({ label, width }) => [label, width]), [['DATA', 4]])
  assert.ok(core.geometry.subcircuitSheet(importedSheet.circuit, [high, nested]).document.electrical.components.some(({ id }) => id === device))
  await assert.rejects(sheets.sheetFromFile(new File(['bad'], 'bad.json')), /Wires JSON/)
  await assert.rejects(sheets.sheetFromLink('https://wires.example/editor'), /full Wires link/)
  assert.throws(() => sheets.validateSheet(importedSheet, 16), /nesting exceeds/)

  const arranged = { ...importedSheet, ports: importedSheet.ports.map(port => ({ ...port, side: 1, position: 2 })) }
  const libraryId = sheets.saveLibrarySheet(arranged, 'Bus module')
  const entry = sheets.listLibrarySheets().find(({ id }) => id === libraryId)
  assert.equal(entry.snapshot.circuit.title, 'Bus module')
  assert.deepEqual(entry.snapshot.ports, arranged.ports, 'The library retains an arranged symbol interface')
  const host = core.editing.create(core.document.empty(), () => {}, circuitEditingOptions)
  const place = (snapshot, x) => host.execute({ type: 'addComponent', kind: 'subcircuit', x, y: 0, rotation: 0, subcircuit: sheets.validateSheet(snapshot) })
  const firstSheet = place(importedSheet, 0)
  const secondSheet = place(entry.snapshot, 500)
  const firstCopy = core.geometry.subcircuitSheet(host.document, [firstSheet]).document
  host.execute({ type: 'editSubcircuitInstance', componentId: firstSheet, circuit: { ...firstCopy, title: 'Edited copy' } })
  assert.equal(core.geometry.subcircuitSheet(host.document, [secondSheet]).document.title, 'Bus module')
  assert.equal(sheets.listLibrarySheets()[0].snapshot.circuit.title, 'Bus module')
  assert.equal(sheetSource.document.title, sheetDocument.title)
  host.undo()
  assert.equal(core.geometry.subcircuitSheet(host.document, [firstSheet]).document.title, sheetDocument.title)
  host.undo()
  assert.equal(host.document.electrical.components.length, 1, 'Placing a sheet is one undoable edit')
  sheets.removeLibrarySheet(libraryId)
  assert.deepEqual(sheets.listLibrarySheets(), [])
  assert.equal(host.document.electrical.components.length, 1, 'Removing a library entry preserves placed copies')

  const { drawnSheet, sheetLayoutChange } = await server.ssrLoadModule('/src/editor/SheetLayoutHandles.tsx')
  const { liveSheetSession } = await server.ssrLoadModule('/src/editor/liveSheetSession.ts')
  const { defaultScopeLayout } = await server.ssrLoadModule('/src/editor/scopeLayout.ts')
  const { splitLegacyProbes } = await server.ssrLoadModule('/src/editor/voltageProbes.ts')
  const enginePath = fileURLToPath(new URL('../dist/engine/', import.meta.url))
  const newCircuit = () => core.editing.create(core.document.empty(), () => {}, circuitEditingOptions)
  const parent = newCircuit()
  const { origin, columns, rows } = drawnSheet({ x: 350, y: -50 }, { x: 650, y: 150 })
  const dividerId = parent.execute({ type: 'addComponent', kind: 'subcircuit', ...origin, rotation: 0,
    subcircuit: { columns, rows, ports: [], circuit: { ...core.document.empty(), title: 'Divider' } },
  })
  const divider = liveSheetSession(parent, [dividerId])
  const addTerminal = (name, x, y, rotation) => {
    const id = divider.addComponent('hierarchicalLabel', x, y, rotation)
    divider.execute({ type: 'setParameters', componentId: id, parameters: { name } })
    return id
  }
  const input = addTerminal('IN', 0, 0, 180)
  const output = addTerminal('OUT', 850, 0, 0)
  const upper = divider.addComponent('resistor', 250, 0)
  const lower = divider.addComponent('resistor', 450, 200, 90)
  const ground = divider.addComponent('ground', 450, 450)
  for (const [from, to] of [
    [pin(input, 'in'), pin(upper, 'a')],
    [pin(upper, 'b'), pin(lower, 'a')],
    [pin(lower, 'a'), pin(output, 'in')],
    [pin(lower, 'b'), pin(ground, 'g')],
  ]) divider.execute({ type: 'connect', from, to })

  const findSheet = (document, id) => document.electrical.components.find(part => part.id === id)
  const snapshot = core.document.subcircuitParameters(parent.document, findSheet(parent.document, dividerId))
  assert.deepEqual(snapshot.ports.map(({ label, side }) => [label, side]), [['IN', 2], ['OUT', 3]])
  const supply = (editor, id) => {
    const rail = editor.addComponent('voltageRail', -300, 0)
    editor.execute({ type: 'setParameters', componentId: rail, parameters: { waveform: { kind: 'dc', voltage: 6 } } })
    editor.execute({ type: 'connect', from: pin(rail, 'p'), to: pin(id, 'p0') })
  }
  const inspectDivider = (engine, document, traces, expected) => {
    const projection = core.adapter.compile(document)
    const { channels, unresolved } = core.geometry.scopeChannels(document, projection)
    assert.deepEqual(unresolved, [])
    const frame = engine.step(30, core.signals.descriptors(channels))
    for (const trace of traces) {
      const channel = channels.find(({ id }) => id === trace)
      assert.ok(channel, 'The saved scope trace resolves')
      const volts = frame.sampleBatch.values[trace].at(-1)
      assert.ok(Math.abs(volts - expected) < 1e-9, `${channel.label} read ${volts} V, expected ${expected} V`)
    }
    return frame.time
  }
  const install = (document) => {
    const engine = core.adapter.createSession(createEngine(enginePath))
    engine.installProjection(JSON.parse(core.adapter.compile(document).canonical), document.id)
    return engine
  }
  supply(parent, dividerId)
  const initialTrace = parent.addScopeVoltage(pin(dividerId, 'p1'), 'Unloaded divider output')
  inspectDivider(install(parent.document), parent.document, [initialTrace], 3)

  const dividerLibraryId = sheets.saveLibrarySheet(snapshot, 'Reusable divider')
  const reusable = sheets.listLibrarySheets().find(({ id }) => id === dividerLibraryId).snapshot
  const recipient = newCircuit()
  const reusedId = recipient.execute({ type: 'addComponent', kind: 'subcircuit', ...origin, rotation: 0,
    subcircuit: sheets.validateSheet(reusable),
  })
  assert.notEqual(reusedId, dividerId)
  supply(recipient, reusedId)
  const load = recipient.addComponent('resistor', 950, 200, 90)
  const loadGround = recipient.addComponent('ground', 950, 450)
  const outPin = pin(reusedId, 'p1')
  const loadPin = pin(load, 'a')
  // The third 1 kΩ resistor loads the divider to 2 V and makes a broken OUT connection measurable.
  recipient.execute({ type: 'connect', from: outPin, to: loadPin })
  recipient.execute({ type: 'connect', from: pin(load, 'b'), to: pin(loadGround, 'g') })
  const sheetTrace = recipient.addScopeVoltage(outPin, 'Sheet OUT')
  const loadTrace = recipient.addScopeVoltage(loadPin, 'Loaded divider output')
  const traces = [sheetTrace, loadTrace]
  recipient.transaction('Open the scope', draft => {
    draft.layout.scopes = { ...defaultScopeLayout(), open: true }
  })
  const beforeMove = recipient.document
  const activeEngine = install(beforeMove)
  const canonical = core.adapter.compile(beforeMove).canonical
  const assertConnected = (document) => {
    const outgoing = document.electrical.wires.find(({ from }) =>
      core.geometry.referenceKey(from) === core.geometry.referenceKey(outPin))
    assert.ok(outgoing, 'The parent wire remains attached to the sheet OUT pin')
    assert.deepEqual(core.geometry.route(document, outgoing)[0], core.geometry.pin(document, outPin))
    assert.deepEqual(document.probes.find(({ id }) => id === sheetTrace).positive, outPin)
    assert.equal(core.adapter.compile(document).canonical, canonical)
  }
  let time = inspectDivider(activeEngine, beforeMove, traces, 2)
  const part = findSheet(beforeMove, reusedId)
  const move = sheetLayoutChange(part, beforeMove.layout.components[reusedId], { terminal: output }, { x: -150, y: -50 })
  assert.ok(move, 'Dragging OUT has a new destination')
  recipient.execute({ type: 'setSheetLayout', componentId: reusedId, ...move })
  const afterMove = recipient.document
  assert.equal(findSheet(afterMove, reusedId).parameters.ports[1].side, 0, 'OUT moves to the top edge')
  assert.notDeepEqual(core.geometry.pin(afterMove, outPin), core.geometry.pin(beforeMove, outPin))
  assert.equal(findSheet(parent.document, dividerId).parameters.ports[1].side, 3, 'Moving OUT leaves the original sheet alone')
  const checkWhileRunning = (document) => {
    assertConnected(document)
    const nextTime = inspectDivider(activeEngine, document, traces, 2)
    assert.ok(nextTime > time, 'Scope sampling continues without restarting the simulation')
    time = nextTime
  }
  checkWhileRunning(afterMove)
  recipient.undo()
  assert.deepEqual(recipient.document, beforeMove)
  checkWhileRunning(recipient.document)
  recipient.redo()
  assert.deepEqual(recipient.document, afterMove)
  checkWhileRunning(recipient.document)

  const shareLink = await w.circuitLink(recipient.document)
  sheets.removeLibrarySheet(dividerLibraryId)
  assert.deepEqual(sheets.listLibrarySheets(), [], 'The recipient has no library entry to resolve')
  const shared = await w.readCircuitLink(new URL(shareLink).hash)
  const file = new File([JSON.stringify(recipient.document)], 'divider.json')
  for (const [name, saved] of [['shared link', shared], ['JSON file', JSON.parse(await file.text())]]) {
    const reopenedSession = newCircuit()
    reopenedSession.replace(splitLegacyProbes(core.document.validate(saved)))
    const reopened = reopenedSession.document
    assert.deepEqual(reopened, afterMove, `${name} preserves the placed sheet and its scope`)
    assertConnected(reopened)
    inspectDivider(install(reopened), reopened, traces, 2)
  }
  console.log('Hierarchical divider: 3 V unloaded and 2 V under load through library reuse, pin move, undo/redo, JSON and share-link reopen.')

  const busDesign = newCircuit()
  const busSheet = newCircuit()
  const dataLabel = busSheet.addComponent('hierarchicalLabel', 650, 0)
  busSheet.execute({ type: 'setParameters', componentId: dataLabel, parameters: { name: 'DATA' } })
  const busInput = busSheet.addComponent('busInput', -300, 0)
  busSheet.execute({ type: 'setParameters', componentId: busInput, parameters: { value: 13 } })
  const innerSplitter = busSheet.addComponent('busSplitter', 200, 250)
  for (const to of [pin(dataLabel, 'in'), pin(innerSplitter, 'bus')]) {
    busSheet.execute({ type: 'connect', from: pin(busInput, 'bus'), to })
  }
  const modelId = busDesign.execute({ type: 'defineSubcircuit', parameters: core.editing.sheetFromDocument(busSheet.document) })
  const model = core.document.subcircuitLink(busDesign.document.subcircuitModels[0])
  const placeBusSheet = (x, y) => busDesign.execute({ type: 'addComponent', kind: 'subcircuit', x, y, subcircuit: model })
  const busInstance = placeBusSheet(0, 0)
  const sibling = placeBusSheet(0, 700)
  const parentSplitter = busDesign.addComponent('busSplitter', 650, 0)
  const dataPin = pin(busInstance, 'p0')
  busDesign.execute({ type: 'connect', from: dataPin, to: pin(parentSplitter, 'bus') })
  const retainedOutputs = [0, 1].map(bit => {
    const from = pin(parentSplitter, `B${bit}`)
    const { x, y } = core.geometry.pin(busDesign.document, from)
    const output = busDesign.addComponent('logicOutput', x + 350, y)
    busDesign.execute({ type: 'connect', from, to: pin(output, 'in') })
    return output
  })
  const dataWire = busDesign.document.electrical.wires.find(({ from }) => from.componentId === busInstance).id
  const addBitTrace = (bit) => busDesign.transaction('Plot bus bit', draft => {
    draft.probes.push({ id: `data-${bit}`, kind: 'voltage', label: `DATA[${bit}]`, busBit: { wireId: dataWire, bit } })
  })
  for (const bit of [0, 1, 2, 3]) addBitTrace(bit)
  const originalBus = busDesign.document
  const busEngine = install(originalBus)
  let busTime = 0
  const sampleBus = (engine, document, width) => {
    const projection = core.adapter.compile(document)
    const { channels, unresolved } = core.geometry.scopeChannels(document, projection)
    assert.deepEqual(unresolved, [])
    const frame = engine.step(15, core.signals.descriptors(channels))
    if (engine === busEngine) {
      assert.ok(frame.time > busTime, 'A bus-width edit preserves simulation time')
      busTime = frame.time
    }
    const bits = [5, 0, 5, 5, ...Array(width - 4).fill(0)]
    assert.deepEqual(frame.busVoltages[parentSplitter].bus, bits)
    assert.deepEqual(bits.map((_, bit) => frame.pinVoltages[parentSplitter][`B${bit}`]), bits)
    assert.deepEqual(retainedOutputs.map(id => frame.pinVoltages[id].in), bits.slice(0, 2))
    assert.deepEqual(bits.slice(0, 4).map((_, bit) => frame.sampleBatch.values[`data-${bit}`].at(-1)), bits.slice(0, 4))
    for (const id of [busInstance, sibling]) {
      assert.equal(findSheet(document, id).parameters.ports[0].width, width)
      assert.equal(core.geometry.subcircuitSheet(document, [id]).document.electrical.components.find(part => part.id === innerSplitter).parameters.bits, width)
    }
  }
  const applyBus = (document, width) => {
    const projection = core.adapter.compile(document)
    assert.equal(busEngine.updateProjection(JSON.parse(projection.canonical), document.id).appliedAtTime, busTime)
    sampleBus(busEngine, document, width)
  }
  const liveBus = liveSheetSession(busDesign, [busInstance])
  const setBusWidth = bits => liveBus.execute({ type: 'setParameters', componentId: busInput, parameters: { bits } })
  sampleBus(busEngine, originalBus, 4)
  setBusWidth(8)
  const wideBus = busDesign.document
  applyBus(wideBus, 8)
  liveBus.undo()
  assert.deepEqual(busDesign.document, originalBus)
  applyBus(busDesign.document, 4)
  liveBus.redo()
  assert.deepEqual(busDesign.document, wideBus)
  applyBus(busDesign.document, 8)

  const assertShrinkBlocked = (error) => {
    const before = busDesign.document
    assert.throws(() => setBusWidth(4), error)
    assert.deepEqual(busDesign.document, before, 'A rejected shrink preserves the entire design')
  }
  const bit7 = pin(parentSplitter, 'B7')
  const bit7Position = core.geometry.pin(wideBus, bit7)
  busDesign.execute({ type: 'connect', from: bit7, to: { kind: 'point', point: { x: bit7Position.x + 300, y: bit7Position.y } } })
  assertShrinkBlocked(/splitter bit 7 is in use/i)
  busDesign.undo()
  addBitTrace(7)
  assertShrinkBlocked(/DATA\[7\].*Remove the trace/)
  busDesign.undo()
  busDesign.transaction('Plot internal bit', draft => draft.probes.push({
    id: 'inner-seven', kind: 'voltage', label: 'Inside bit 7',
    hierarchy: { path: [sibling], sheetId: busSheet.document.id, target: pin(innerSplitter, 'B7') },
  }))
  assertShrinkBlocked(/Inside bit 7.*Remove the trace/)
  busDesign.undo()
  setBusWidth(4)
  applyBus(busDesign.document, 4)
  liveBus.undo()
  assert.deepEqual(busDesign.document, wideBus)
  const busLink = await w.circuitLink(busDesign.document)
  const reopenedBus = newCircuit()
  reopenedBus.replace(await w.readCircuitLink(new URL(busLink).hash))
  assert.deepEqual(reopenedBus.document, wideBus)
  sampleBus(install(reopenedBus.document), reopenedBus.document, 8)

  liveBus.redo()
  const fixedWidth = busDesign.addComponent('instructionDisplay', 1300, 800)
  busDesign.execute({ type: 'setParameters', componentId: fixedWidth, parameters: { busMode: true, bitCount: 4 } })
  busDesign.execute({ type: 'connect', from: pin(sibling, 'p0'), to: pin(fixedWidth, 'bus') })
  const sharedWithFixedWidth = busDesign.document
  assert.throws(() => setBusWidth(8), /Sheet pin DATA.*incompatible pin/)
  assert.deepEqual(busDesign.document, sharedWithFixedWidth, 'One conflicting instance blocks the edit for the entire shared model')

  busDesign.undo()
  busDesign.execute({ type: 'remove', selection: [{ kind: 'component', id: sibling }] })
  const connectGlobalBus = (editor, from, x, y) => {
    const label = editor.addComponent('globalLabel', x, y)
    editor.execute({ type: 'setParameters', componentId: label, parameters: { name: 'SYSTEM_DATA' } })
    editor.execute({ type: 'connect', from, to: pin(label, 'in') })
  }
  connectGlobalBus(liveBus, pin(busInput, 'bus'), -100, -300)
  connectGlobalBus(busDesign, pin(fixedWidth, 'bus'), 1750, 800)
  const busWithGlobalAlias = busDesign.document
  assert.equal(install(busWithGlobalAlias).step(10).busVoltages[fixedWidth].bus[3], 5)
  assert.throws(() => setBusWidth(8), /incompatible global bus/i)
  assert.deepEqual(busDesign.document, busWithGlobalAlias, 'A global width conflict cannot reach the running circuit')

  const wrapper = newCircuit()
  wrapper.replace(wideBus)
  const wrapperPort = wrapper.addComponent('hierarchicalLabel', 350, -400)
  wrapper.execute({ type: 'setParameters', componentId: wrapperPort, parameters: { name: 'DATA' } })
  wrapper.execute({ type: 'connect', from: dataPin, to: pin(wrapperPort, 'in') })
  const top = newCircuit()
  const wrapperId = top.execute({ type: 'addComponent', kind: 'subcircuit', x: 0, y: 0,
    subcircuit: core.editing.sheetFromDocument(wrapper.document),
  })
  const topSplitter = top.addComponent('busSplitter', 800, 0)
  top.execute({ type: 'setParameters', componentId: topSplitter, parameters: { bits: 8 } })
  top.execute({ type: 'connect', from: pin(wrapperId, 'p0'), to: pin(topSplitter, 'bus') })
  liveSheetSession(top, [wrapperId, busInstance]).execute({ type: 'setParameters', componentId: busInput, parameters: { bits: 4 } })
  assert.equal(findSheet(top.document, wrapperId).parameters.ports[0].width, 4)
  assert.deepEqual(install(top.document).step(10).busVoltages[topSplitter].bus, [5, 0, 5, 5])
  console.log('Hierarchical bus: width changes preserve bit order, shared instances, and simulation time through undo, redo, and link reopen.')

  const source='<cir><r x="0 0 96 0" r="1000"/><x x="0 40 100 40" te="Δ Bias + 2 µV"/></cir>'
  const lz=runInNewContext(readFileSync(new URL('../../../engine/upstream/war/lz-string.min.js',import.meta.url),'utf8')+'\nLZString')
  const rawLink=new URL(`https://offline.invalid/?cct=${encodeURIComponent(source)}`)
  const zipLink=new URL(`https://offline.invalid/?ctz=${lz.compressToEncodedURIComponent(source)}`)
  const raw=readFalstadCircuitLink(rawLink)
  const zipped=readFalstadCircuitLink(zipLink)
  assert.ok(raw.document,JSON.stringify(raw.diagnostics))
  assert.ok(zipped.document,JSON.stringify(zipped.diagnostics))
  assert.deepEqual({...zipped.document,id:raw.document.id},raw.document)
  assert.equal(zipped.document.layout.drawings[0].text,'Δ Bias + 2 µV')
  assert.equal(readFalstadCircuitLink(new URL('https://offline.invalid/?foo=1')),null)
  assert.throws(()=>readFalstadCircuitLink(new URL('https://offline.invalid/?ctz=%3F')),/Invalid compressed/)
  assert.equal(readFalstadCircuitLink(new URL('https://offline.invalid/?cct=invalid')).document,null)

  const fixture = name => readFileSync(new URL(`../../../tools/fixtures/falstad-import/${name}`,import.meta.url),'utf8')
  for (const name of ['legacy-rc-controls.txt','xml-divider-controls.xml','shared-slider.txt','shared-slider.xml']) {
    const source = fixture(name)
    const file = prepareFalstadImport(source)
    assert.ok(file.document,JSON.stringify(file.diagnostics))
    for (const query of [`cct=${encodeURIComponent(source)}`,`ctz=${lz.compressToEncodedURIComponent(source)}`]) {
      const imported = readFalstadCircuitLink(new URL(`https://offline.invalid/?${query}`))
      assert.ok(imported?.document,JSON.stringify(imported?.diagnostics))
      assert.deepEqual({...imported.document,id:file.document.id},file.document)
      assert.deepEqual(imported.diagnostics,file.diagnostics)
      const destination = core.editing.create(core.document.empty(),()=>{},circuitEditingOptions)
      commitFalstadImport(imported, destination.replace)
      const saved = await w.circuitLink(destination.document)
      const reopened = core.editing.create(await w.readCircuitLink(new URL(saved).hash),()=>{},circuitEditingOptions).document
      assert.deepEqual(reopened,destination.document)
    }
  }

  let workspaceChanges = 0
  const active = core.editing.create(raw.document,()=>{workspaceChanges++},circuitEditingOptions)
  const before = active.document
  const shorted = fixture('shorted-source.txt')
  assert.ok(core.falstad.importText(shorted).document, 'A shorted source is structurally valid before preflight')
  const rejected = prepareFalstadImport(shorted)
  assert.equal(rejected.document,null)
  assert.ok(rejected.diagnostics.some(({code})=>code==='CIRCUIT_PREFLIGHT'))
  for (const candidate of [
    rejected,
    readFalstadCircuitLink(new URL(`https://offline.invalid/?ctz=${lz.compressToEncodedURIComponent(shorted)}`)),
    prepareFalstadImport('<cir>\n  <unsupported x="0 0 96 0"/>\n</cir>'),
  ]) {
    assert.throws(()=>commitFalstadImport(candidate,active.replace),/Unsupported ideal source\/switch loop|Line 2: Unsupported Falstad XML component/)
    assert.deepEqual(active.document,before)
    assert.equal(active.canUndo,false)
  }
  assert.equal(workspaceChanges,0)
  assert.ok(prepareFalstadImport('<cir><x x="0 40 100 40" te="Annotation only"/></cir>').document)
  localStorage.setItem('wires.workspace.v1.circuit.broken', '{bad')
  assert.equal(w.listEntries('circuit').length, 1, 'A damaged entry does not hide other circuits')
  console.log('Circuit workspace: recovery, share links, sheet import, and local sheet library passed')
} finally {
  await server.close()
}
