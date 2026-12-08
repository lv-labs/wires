import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { EditorDialog } from "./EditorDialog"

export function SheetProperties({
  name,
  title = "Sheet properties",
  submitLabel = "Apply",
  onApply,
  onClose,
}: {
  name: string
  title?: string
  submitLabel?: string
  onApply: (name: string) => void
  onClose: () => void
}) {
  const [error, setError] = useState("")
  return (
    <EditorDialog title={title} onClose={onClose}>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          const next = String(
            new FormData(event.currentTarget).get("name") ?? ""
          ).trim()
          if (!next) {
            setError("Enter a sheet name.")
            return
          }
          try {
            onApply(next)
          } catch (cause) {
            setError(cause instanceof Error ? cause.message : String(cause))
          }
        }}
      >
        <label className="grid gap-2 text-sm">
          Sheet name
          <Input
            data-primary
            name="name"
            defaultValue={name}
            maxLength={80}
            required
          />
        </label>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{submitLabel}</Button>
        </div>
      </form>
    </EditorDialog>
  )
}
