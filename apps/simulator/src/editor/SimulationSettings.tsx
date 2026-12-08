import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { EditorDialog } from "./EditorDialog"
import type { SimulationOptions } from "./core"

export function SimulationSettings({
  settings,
  onApply,
  onClose,
}: {
  settings: SimulationOptions
  onApply: (settings: SimulationOptions) => void
  onClose: () => void
}) {
  const [error, setError] = useState("")
  const [adaptive, setAdaptive] = useState(settings.minTimeStep !== undefined)
  const micros = (seconds: number) => Number((seconds * 1e6).toPrecision(15))
  const initialMinimum = settings.minTimeStep ?? Math.min(settings.timeStep, 5e-11)
  return (
    <EditorDialog title="Simulation settings" onClose={onClose}>
      <form
        className="grid gap-4 text-sm"
        onSubmit={(event) => {
          event.preventDefault()
          try {
            const fields = new FormData(event.currentTarget)
            const entered = Number(fields.get("timeStep"))
            const timeStep = entered === micros(settings.timeStep) ? settings.timeStep : entered / 1e6
            if (!Number.isFinite(timeStep) || timeStep <= 0)
              throw new Error("Time step must be a positive, finite number.")
            const enteredMinimum = Number(fields.get("minTimeStep"))
            const minTimeStep = enteredMinimum === micros(initialMinimum) ? initialMinimum : enteredMinimum / 1e6
            if (adaptive && (!Number.isFinite(minTimeStep) || minTimeStep <= 0 || minTimeStep > timeStep))
              throw new Error("Minimum timestep must be positive and no greater than the maximum timestep.")
            onApply(adaptive ? { timeStep, minTimeStep } : { timeStep })
            onClose()
          } catch (cause) {
            setError(cause instanceof Error ? cause.message : String(cause))
          }
        }}
      >
        <label className="grid gap-1.5">
          {adaptive ? "Maximum time step (µs)" : "Time step (µs)"}
          <Input
            name="timeStep"
            type="number"
            step="any"
            min={0}
            required
            defaultValue={micros(settings.timeStep)}
            data-primary
          />
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={adaptive} onChange={(event) => setAdaptive(event.target.checked)} />
          Adaptive timestepping
        </label>
        {adaptive && (
          <label className="grid gap-1.5">
            Minimum time step (µs)
            <Input name="minTimeStep" type="number" step="any" min={0} required
              defaultValue={micros(initialMinimum)} />
          </label>
        )}
        {error && (
          <p role="alert" className="text-destructive">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2 border-t pt-3">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </EditorDialog>
  )
}
