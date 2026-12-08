import { readCircuitLink } from "./circuitWorkspace"
import { core } from "./core"
import type { CircuitDocument, SheetSnapshot } from "./core"
import { splitLegacyProbes } from "./voltageProbes"

const prefix = "wires.sheets.v1."
const maxFileBytes = 8_000_000

function importSheet(document: CircuitDocument) {
  return core.editing.sheetFromDocument(
    splitLegacyProbes(core.document.validate(document))
  )
}

export function validateSheet(snapshot: SheetSnapshot, parentDepth = 0) {
  const host = core.document.empty()
  const sheet = {
    id: "sheet",
    kind: "subcircuit",
    modelVersion: 1,
    parameters: snapshot,
  }
  host.electrical.components.push(sheet)
  host.layout.components.sheet = { x: 0, y: 0, rotation: 0, mirror: false }
  core.document.validate(host, parentDepth)
  return snapshot
}

export async function sheetFromFile(file: File) {
  if (file.size > maxFileBytes)
    throw new Error("Choose a Wires JSON file smaller than 8 MB.")
  let document: CircuitDocument
  try {
    document = JSON.parse(await file.text())
  } catch {
    throw new Error("This file could not be read as Wires JSON.")
  }
  return importSheet(document)
}

export async function sheetFromLink(value: string) {
  const hash = value.startsWith("#") ? value : URL.parse(value)?.hash
  const document = hash && (await readCircuitLink(hash))
  if (!document)
    throw new Error("Paste the full Wires link created by Save to link.")
  return importSheet(document)
}

export type SheetLibraryEntry = {
  id: string
  updated: number
  snapshot: SheetSnapshot
}

export function listLibrarySheets(storage = localStorage): SheetLibraryEntry[] {
  const entries: SheetLibraryEntry[] = []
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index)
    if (!key?.startsWith(prefix)) continue
    try {
      const entry = JSON.parse(
        storage.getItem(key) ?? "null"
      ) as SheetLibraryEntry | null
      if (
        entry?.id === key.slice(prefix.length) &&
        Number.isFinite(entry.updated) &&
        typeof entry.snapshot?.circuit?.title === "string"
      )
        entries.push(entry)
    } catch {
      // Keep other items accessible if one stored entry is damaged.
    }
  }
  return entries.sort((a, b) => b.updated - a.updated)
}

export function saveLibrarySheet(
  snapshot: SheetSnapshot,
  name: string,
  storage = localStorage
) {
  const entry: SheetLibraryEntry = {
    id: crypto.randomUUID(),
    updated: Date.now(),
    snapshot: validateSheet({
      ...snapshot,
      circuit: { ...snapshot.circuit, title: name },
    }),
  }
  try {
    storage.setItem(prefix + entry.id, JSON.stringify(entry))
  } catch {
    throw new Error(
      "Could not save the sheet. Browser storage may be full or unavailable."
    )
  }
  return entry.id
}

export function removeLibrarySheet(id: string, storage = localStorage) {
  storage.removeItem(prefix + id)
}
