import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { EditorDialog } from "./EditorDialog"
import type { SubcircuitModel, SubcircuitPinLayout } from "./core"

export function SubcircuitPinLayoutDialog({
  model,
  onApply,
  onClose,
}: {
  model: SubcircuitModel
  onApply: (layout: SubcircuitPinLayout) => void
  onClose: () => void
}) {
  const [error, setError] = useState("")
  const { columns, rows, ports } = model.parameters
  return (
    <EditorDialog title="Edit subcircuit pin layout" onClose={onClose}>
      <form
        className="grid gap-3 text-sm"
        onSubmit={(event) => {
          event.preventDefault()
          const form = new FormData(event.currentTarget)
          try {
            onApply({
              columns: Number(form.get("columns")),
              rows: Number(form.get("rows")),
              showName: form.get("showName") === "on",
              ports: ports.map(({ terminal }, i) => ({
                terminal,
                side: Number(form.get(`side-${i}`)),
                position: Number(form.get(`position-${i}`)) - 1,
                marking: String(form.get(`marking-${i}`) || "") || undefined,
              })),
            })
            onClose()
          } catch (cause) {
            setError(cause instanceof Error ? cause.message : String(cause))
          }
        }}
      >
        <div className="grid grid-cols-2 gap-2">
          <label>
            Columns{" "}
            <Input
              name="columns"
              type="number"
              min={1}
              max={32}
              required
              defaultValue={columns}
              data-primary
            />
          </label>
          <label>
            Rows{" "}
            <Input
              name="rows"
              type="number"
              min={1}
              max={32}
              required
              defaultValue={rows}
            />
          </label>
        </div>
        <p className="text-muted-foreground">
          Positions start at 1 and run left to right or top to bottom.
        </p>
        <label className="flex items-center gap-2">
          <input name="showName" type="checkbox" defaultChecked={model.parameters.showName !== false} />
          Show model name inside symbol
        </label>
        {ports.map(({ terminal, label, side, position, marking, width }, i) => (
          <fieldset
            key={terminal}
            className="grid grid-cols-3 gap-2 rounded border p-2"
          >
            <legend className="px-1 font-medium">
              {label}
              {width > 1 ? ` (${width} bits)` : ""}
            </legend>
            <label>
              Side
              <NativeSelect name={`side-${i}`} defaultValue={String(side)}>
                {["Top", "Bottom", "Left", "Right"].map((name, index) => (
                  <NativeSelectOption key={name} value={index}>
                    {name}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </label>
            <label>
              Position{" "}
              <Input
                name={`position-${i}`}
                type="number"
                min={1}
                max={32}
                required
                defaultValue={position + 1}
              />
            </label>
            <label>
              Marking
              <NativeSelect name={`marking-${i}`} defaultValue={marking ?? ""}>
                <NativeSelectOption value="">From label</NativeSelectOption>
                <NativeSelectOption value="none">None</NativeSelectOption>
                <NativeSelectOption value="clock">Clock</NativeSelectOption>
                <NativeSelectOption value="bubble">
                  Inversion bubble
                </NativeSelectOption>
                <NativeSelectOption value="overbar">Overbar</NativeSelectOption>
              </NativeSelect>
            </label>
          </fieldset>
        ))}
        {error && (
          <p role="alert" className="text-destructive">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save pin layout</Button>
        </div>
      </form>
    </EditorDialog>
  )
}
