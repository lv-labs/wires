import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { EditorDialog } from "./EditorDialog"
import { core } from "./core"
import type { CircuitDocument, Component } from "./core"

export function SubcircuitPlacement({
  document,
  newSheet = false,
  onPlace,
  onSaveModel,
  onEditModel,
  onClose,
}: {
  document: CircuitDocument
  newSheet?: boolean
  onPlace: (parameters: Component["parameters"]) => void
  onSaveModel: (parameters: Component["parameters"]) => boolean
  onEditModel: (id: string) => void
  onClose: () => void
}) {
  const instances = document.electrical.components.filter(
    ({ kind, parameters }) => kind === "subcircuit" && !parameters.modelId
  )
  const models = document.subcircuitModels ?? []
  const [source, setSource] = useState("")
  const [error, setError] = useState("")
  const title = (component: Component) =>
    core.document.subcircuitParameters(document, component).circuit.title
  const model = models.find(({ id }) => `model:${id}` === source)

  return (
    <EditorDialog title={newSheet ? "New hierarchical sheet" : "Place subcircuit"} onClose={onClose}>
      <form
        className="grid gap-3 text-sm"
        onSubmit={(event) => {
          event.preventDefault()
          try {
            if (model) {
              onPlace(core.document.subcircuitLink(model))
            } else if (source) {
              const instance = instances.find(
                ({ id }) => `instance:${id}` === source
              )
              if (!instance)
                throw new Error(
                  "The selected subcircuit is no longer on the sheet"
                )
              onPlace(instance.parameters)
            } else {
              const fields = new FormData(event.currentTarget)
              const terminals = (key: string) =>
                String(fields.get(key) ?? "")
                  .split(",")
                  .map((value) => value.trim())
                  .filter(Boolean)
              const parameters = core.catalog.createSubcircuitParameters(
                String(fields.get("title") ?? "").trim(),
                terminals("left"),
                terminals("right")
              )
              const submitter = (event.nativeEvent as SubmitEvent)
                .submitter as HTMLButtonElement | null
              if (submitter?.value === "save-model") {
                if (onSaveModel(parameters)) onClose()
              } else onPlace(parameters)
            }
          } catch (cause) {
            setError(cause instanceof Error ? cause.message : String(cause))
          }
        }}
      >
        {!newSheet && (instances.length > 0 || models.length > 0) && (
          <label className="grid gap-1.5">
            Subcircuit
            <NativeSelect
              value={source}
              onChange={(event) => setSource(event.target.value)}
            >
              <NativeSelectOption value="">New subcircuit</NativeSelectOption>
              {models.map((model, i) => (
                <NativeSelectOption key={model.id} value={`model:${model.id}`}>
                  {model.parameters.circuit.title} (shared model {i + 1})
                </NativeSelectOption>
              ))}
              {instances.map((instance, i) => (
                <NativeSelectOption
                  key={instance.id}
                  value={`instance:${instance.id}`}
                >
                  {title(instance)}
                  {instances.filter((item) => title(item) === title(instance))
                    .length > 1
                    ? ` (${i + 1})`
                    : ""}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
        )}
        {!source && (
          <>
            <label className="grid gap-1.5">
              Name{" "}
              <Input
                name="title"
                defaultValue={newSheet ? "Sheet" : "Subcircuit"}
                required
                maxLength={80}
                data-primary
              />
            </label>
            <label className="grid gap-1.5">
              Left terminals <Input name="left" defaultValue={newSheet ? "" : "In"} />
            </label>
            <label className="grid gap-1.5">
              Right terminals <Input name="right" defaultValue={newSheet ? "" : "Out"} />
            </label>
            <p className="text-muted-foreground">
              {newSheet
                ? "Double-click the placed symbol to open the child sheet and add hierarchical labels."
                : "Separate terminal names with commas. Double-click the placed subcircuit to wire its internals."}
            </p>
          </>
        )}
        {error && (
          <p role="alert" className="text-destructive">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          {model && (
            <Button
              type="button"
              variant="outline"
              onClick={() => onEditModel(model.id)}
            >
              Edit model
            </Button>
          )}
          <Button type="submit">Place on sheet</Button>
          {!source && (
            <Button type="submit" variant="outline" value="save-model">
              Save shared model
            </Button>
          )}
        </div>
      </form>
    </EditorDialog>
  )
}
