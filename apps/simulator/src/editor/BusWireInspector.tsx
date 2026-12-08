import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { EditorDialog } from "./EditorDialog"
import { format } from "./componentValue"

type Readings = {
  width: number
  voltages?: readonly number[]
  plotted: ReadonlySet<number>
  canPlot: boolean
  onPlot: (bit: number) => void
}

export function BusBitReadings({
  width,
  voltages,
  plotted,
  canPlot,
  threshold,
  onPlot,
}: Readings & { threshold: number }) {
  const readings = voltages?.length === width ? voltages : undefined
  const states =
    readings && Number.isFinite(threshold)
      ? readings.map((voltage) => Number(voltage > threshold))
      : undefined
  const word = states?.reduce(
    (total, state, bit) => total + state * 2 ** bit,
    0
  )

  return (
    <>
      {word !== undefined && (
        <p className="text-sm tabular-nums">
          <span className="text-muted-foreground">Unsigned</span> {word} · 0x
          {word.toString(16).toUpperCase()}
        </p>
      )}
      {!readings && (
        <p className="text-sm text-muted-foreground">
          Waiting for bus voltages. Start the simulation to see live values.
        </p>
      )}
      {!canPlot && (
        <p className="text-sm text-muted-foreground">
          The oscilloscope is full. Remove a trace to plot another bit.
        </p>
      )}
      <div className="max-h-[50vh] overflow-y-auto">
        <table className="w-full text-left text-sm tabular-nums">
          <thead className="sticky top-0 bg-background text-xs text-muted-foreground">
            <tr>
              <th scope="col">Bit</th>
              <th scope="col">Logic</th>
              <th scope="col">Voltage</th>
              <th scope="col" className="text-right">
                Scope
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: width }, (_, row) => {
              const bit = width - 1 - row
              const saved = plotted.has(bit)
              return (
                <tr key={bit} className="border-t">
                  <th scope="row" className="py-1 font-medium">
                    {bit}
                    {bit === 0 ? " · LSB" : bit === width - 1 ? " · MSB" : ""}
                  </th>
                  <td>{states?.[bit] ?? "—"}</td>
                  <td>{format(readings?.[bit] ?? NaN, "V")}</td>
                  <td className="text-right">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      disabled={saved || !canPlot}
                      aria-label={
                        saved ? `Bit ${bit} plotted` : `Plot bit ${bit}`
                      }
                      onClick={() => onPlot(bit)}
                    >
                      {saved ? "Plotted" : "Plot"}
                    </Button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </>
  )
}

export function BusWireInspector({
  onClose,
  ...readings
}: Readings & { onClose: () => void }) {
  const [threshold, setThreshold] = useState("2.5")
  return (
    <EditorDialog title="Bus bits" onClose={onClose}>
      {readings.width > 1 ? (
        <>
          <label className="flex items-center gap-2 text-sm">
            Logic threshold (V)
            <Input
              className="w-24"
              type="number"
              step="any"
              value={threshold}
              onChange={(event) => setThreshold(event.target.value)}
            />
          </label>
          <BusBitReadings
            {...readings}
            threshold={threshold.trim() ? Number(threshold) : NaN}
          />
        </>
      ) : (
        <p className="text-sm">This wire no longer carries a grouped signal.</p>
      )}
      <Button variant="outline" className="justify-self-end" onClick={onClose}>
        Close
      </Button>
    </EditorDialog>
  )
}
