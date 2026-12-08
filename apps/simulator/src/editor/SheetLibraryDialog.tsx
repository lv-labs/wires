import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { EditorDialog } from "./EditorDialog"
import type { SheetSnapshot } from "./core"
import {
  listLibrarySheets,
  removeLibrarySheet,
  sheetFromFile,
  sheetFromLink,
} from "./sheetLibrary"
import type { SheetLibraryEntry } from "./sheetLibrary"

type SheetDialogProps = {
  onPlace: (sheet: SheetSnapshot) => void
  onClose: () => void
}

function message(cause: unknown) {
  return cause instanceof Error ? cause.message : String(cause)
}

export function ImportSheetDialog({ onPlace, onClose }: SheetDialogProps) {
  const [link, setLink] = useState("")
  const [error, setError] = useState("")
  const [importing, setImporting] = useState(false)
  const attempt = useRef(0)
  useEffect(
    () => () => {
      attempt.current++
    },
    []
  )

  async function prepare(read: () => Promise<SheetSnapshot>) {
    const request = ++attempt.current
    setImporting(true)
    setError("")
    try {
      const sheet = await read()
      if (request === attempt.current) onPlace(sheet)
    } catch (cause) {
      if (request === attempt.current) setError(message(cause))
    } finally {
      if (request === attempt.current) setImporting(false)
    }
  }

  return (
    <EditorDialog title="Import Sheet" onClose={onClose}>
      <label className="grid gap-2 text-sm">
        Wires JSON file
        <Input
          type="file"
          accept=".json,application/json"
          disabled={importing}
          onChange={(event) => {
            const file = event.currentTarget.files?.[0]
            event.currentTarget.value = ""
            if (file) void prepare(() => sheetFromFile(file))
          }}
        />
      </label>
      <form
        className="grid gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          if (!importing && link.trim())
            void prepare(() => sheetFromLink(link.trim()))
        }}
      >
        <label className="grid gap-2 text-sm">
          Wires link
          <Input
            data-primary
            value={link}
            onChange={(event) => setLink(event.target.value)}
            disabled={importing}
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
          <Button type="submit" disabled={importing || !link.trim()}>
            Import from Link
          </Button>
        </div>
      </form>
    </EditorDialog>
  )
}

export function SheetLibraryDialog({ onPlace, onClose }: SheetDialogProps) {
  const [entries, setEntries] = useState<SheetLibraryEntry[]>([])
  const [removing, setRemoving] = useState<string | null>(null)
  const [error, setError] = useState("")
  useEffect(() => {
    function refresh() {
      try {
        setEntries(listLibrarySheets())
      } catch (cause) {
        setError(message(cause))
      }
    }
    refresh()
    window.addEventListener("storage", refresh)
    return () => window.removeEventListener("storage", refresh)
  }, [])

  return (
    <EditorDialog title="Sheet Library" onClose={onClose}>
      {!entries.length && !error && (
        <p className="text-sm text-muted-foreground">
          No sheets saved in this browser.
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {entries.map(({ id, snapshot, updated }) => (
        <div
          key={id}
          className="flex flex-wrap items-center gap-2 border-t pt-3"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">
              {snapshot.circuit.title}
            </p>
            <p className="text-xs text-muted-foreground">
              {new Date(updated).toLocaleString()}
            </p>
          </div>
          {removing === id ? (
            <>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setRemoving(null)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => {
                  try {
                    removeLibrarySheet(id)
                    setEntries(listLibrarySheets())
                    setRemoving(null)
                    setError("")
                  } catch (cause) {
                    setError(message(cause))
                  }
                }}
              >
                Confirm removal
              </Button>
            </>
          ) : (
            <>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setRemoving(id)}
              >
                Remove
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  try {
                    onPlace(snapshot)
                  } catch (cause) {
                    setError(message(cause))
                  }
                }}
              >
                Place
              </Button>
            </>
          )}
        </div>
      ))}
    </EditorDialog>
  )
}
