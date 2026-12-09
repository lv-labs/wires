import { core } from "./core"
import type { CircuitDocument, Session } from "./core"
import { circuitEditingOptions } from "./circuitImport"

export function replaceLiveSheet(
  root: CircuitDocument,
  path: string[],
  sheet: CircuitDocument
): CircuitDocument {
  const [id, ...nested] = path
  if (!id) return sheet
  const instance = root.electrical.components.find(
    (part) => part.id === id && part.kind === "subcircuit"
  )
  if (!instance) throw new Error("Sheet no longer exists")
  const previous = core.document.subcircuitParameters(root, instance).circuit
  const circuit = replaceLiveSheet(previous, nested, sheet)
  const parent = core.editing.create(root, () => {}, circuitEditingOptions)
  const modelId = instance.parameters.modelId
  parent.execute(
    typeof modelId === "string"
      ? { type: "editSubcircuitModel", modelId, circuit }
      : { type: "editSubcircuitInstance", componentId: id, circuit }
  )
  return parent.document
}

export function liveSheetSession(root: Session, path: string[]): Session {
  function getSheet(document: CircuitDocument) {
    const sheet = core.geometry.subcircuitSheet(document, path)
    if (!sheet) throw new Error("Sheet no longer exists")
    return sheet.document
  }
  function edit<T>(label: string, change: (session: Session) => T): T {
    const before = root.document
    const current = getSheet(before)
    let changed = false
    const local = core.editing.create(
      current,
      () => {
        changed = true
      },
      circuitEditingOptions
    )
    const result = change(local)
    if (changed) {
      const updated = local.document
      const next = replaceLiveSheet(before, path, updated)
      const widths = new Map(current.electrical.components
        .filter(({ kind }) => kind === "busInput" || kind === "busSplitter")
        .map(({ id, parameters }) => [id, parameters.bits]))
      if (updated.electrical.components.some(({ id, parameters }) =>
        widths.has(id) && widths.get(id) !== parameters.bits
      )) core.adapter.validateBusWidths(next)
      root.transaction(label, (draft) => Object.assign(draft, next))
    }
    return result
  }
  return {
    get document() {
      return getSheet(root.document)
    },
    get canUndo() {
      return root.canUndo
    },
    get canRedo() {
      return root.canRedo
    },
    undo: root.undo,
    redo: root.redo,
    execute: (command) => edit("Edit sheet", (local) => local.execute(command)),
    transaction: (label, change) =>
      edit(label, (local) => local.transaction(label, change)),
    replace: (document) =>
      edit("Replace sheet", (local) => local.replace(document)),
    addComponent: (...args) =>
      edit("Place component", (local) => local.addComponent(...args)),
    addProbe: (...args) =>
      edit("Place voltage probe", (local) => local.addProbe(...args)),
    addScopeVoltage: (...args) =>
      edit("Add voltage to scope", (local) => local.addScopeVoltage(...args)),
  }
}
