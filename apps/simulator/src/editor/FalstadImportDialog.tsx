import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { EditorDialog } from "./EditorDialog"
import { commitFalstadImport, prepareFalstadImport } from "./circuitImport"
import type { CircuitDocument } from "./core"

export function FalstadImportDialog({
  onClose,
  onImport,
  definitionsOnly = false,
}: {
  onClose: () => void
  onImport: (document: CircuitDocument) => void
  definitionsOnly?: boolean
}) {
  const [text, setText] = useState("")
  const [fileError, setFileError] = useState("")
  const result = useMemo(
    () => (text.trim() ? prepareFalstadImport(text, { definitionsOnly }) : null),
    [text, definitionsOnly]
  )
  return (
    <EditorDialog title={definitionsOnly ? "Import subcircuit models" : "Import Falstad circuit"} onClose={onClose}>
      <p className="text-sm text-muted-foreground">
        {definitionsOnly
          ? "Paste a Falstad export or choose a file to add its model definitions to this circuit."
          : "Paste text or XML from Falstad’s Export as Text. Review any import diagnostics before opening the circuit."}
      </p>
      {definitionsOnly && (
        <Input type="file" aria-label="Falstad model file" accept=".xml,.txt" onChange={(event) => {
          const file = event.target.files?.[0]
          if (!file) return
          setFileError("")
          setText("")
          if (file.size > 5_000_000) {
            setFileError("Choose a file smaller than 5 MB.")
            return
          }
          void file.text().then(setText, () => setFileError("The model file could not be read."))
        }} />
      )}
      {fileError && <p role="alert" className="text-sm text-destructive">{fileError}</p>}
      <Textarea
        aria-label="Falstad circuit text"
        className="min-h-48 font-mono text-xs"
        value={text}
        onChange={(event) => { setFileError(""); setText(event.target.value) }}
        maxLength={5_000_000}
        placeholder={definitionsOnly ? '<cir><ccm nm="Model">…' : "$ 1 0.000005 …"}
      />
      {result && (
        <div aria-live="polite" className="max-h-40 overflow-y-auto text-sm">
          {result.document && (
            <p>
              {definitionsOnly
                ? `${result.document.subcircuitModels?.length ?? 0} subcircuit models ready to import.`
                : `${result.document.electrical.components.length} components ready to import.`}
            </p>
          )}
          {result.diagnostics.map((d, i) => (
            <p
              key={i}
              className={
                d.severity === "error"
                  ? "text-destructive"
                  : "text-muted-foreground"
              }
            >
              {d.severity === "error" ? "Error" : "Warning"}
              {d.line ? ` on line ${d.line}` : ""}: {d.message}
            </p>
          ))}
        </div>
      )}
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button
          disabled={!result?.document}
          onClick={() => {
            if (result?.document)
              commitFalstadImport(result, document => onImport({ ...document, id: crypto.randomUUID() }))
          }}
        >
          Import
        </Button>
      </div>
    </EditorDialog>
  )
}
