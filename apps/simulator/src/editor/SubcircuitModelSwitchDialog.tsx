import { useState } from "react"
import { Button } from "@/components/ui/button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { EditorDialog } from "./EditorDialog"
import type { SubcircuitModel } from "./core"

export function SubcircuitModelSwitchDialog({
  models,
  currentModelId,
  onSwitch,
  onClose,
}: {
  models: SubcircuitModel[]
  currentModelId?: string
  onSwitch: (modelId: string) => void
  onClose: () => void
}) {
  const choices = models.filter(({ id }) => id !== currentModelId)
  const [modelId, setModelId] = useState(choices[0]?.id ?? "")
  const [error, setError] = useState("")
  return (
    <EditorDialog title="Switch subcircuit model" onClose={onClose}>
      <form className="grid gap-3 text-sm" onSubmit={(event) => {
        event.preventDefault()
        try {
          if (!modelId) throw new Error("Choose a subcircuit model")
          onSwitch(modelId)
          onClose()
        } catch (cause) {
          setError(cause instanceof Error ? cause.message : String(cause))
        }
      }}>
        <label className="grid gap-1.5">
          Model
          <NativeSelect value={modelId} onChange={(event) => setModelId(event.target.value)}>
            {choices.map(({ id, parameters }) => (
              <NativeSelectOption key={id} value={id}>{parameters.circuit.title}</NativeSelectOption>
            ))}
          </NativeSelect>
        </label>
        <p className="text-muted-foreground">Connected terminals are kept when their names and widths match.</p>
        {error && <p role="alert" className="text-destructive">{error}</p>}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={!modelId}>Switch model</Button>
        </div>
      </form>
    </EditorDialog>
  )
}
