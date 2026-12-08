import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import { createServer } from 'vite'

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
  assert.equal(await w.readCircuitLink('#unrelated'), null)
  await assert.rejects(w.readCircuitLink('#circuit=v1.invalid'))
  const {readFalstadCircuitLink}=await server.ssrLoadModule('/src/editor/falstadLink.ts')
  const {prepareFalstadImport,commitFalstadImport,circuitEditingOptions}=await server.ssrLoadModule('/src/editor/circuitImport.ts')
  const {core}=await server.ssrLoadModule('/src/editor/core.ts')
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
  console.log('Circuit workspace: blank tabs, recovery, refresh, duplication, migration, discard, and share links passed')
} finally {
  await server.close()
}
