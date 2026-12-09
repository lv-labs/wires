import { memo, useId, useMemo, useState } from "react"
import * as symbols from "../../../../packages/circuit-symbols/index.ts"
import type { SymbolProps } from "../../../../packages/circuit-symbols/svg"
import type { CircuitDocument, Component, Frame } from "./core"
import { core } from "./core"
import { sliderField, setProperty } from "./componentSliders"
import type { SliderAdjustment } from "./componentSliders"
import { format, sheetValue } from "./componentValue"
import { SheetLabel } from "./SheetLabel"
import { voltageColour } from "./wireSignals"

export function SymbolBody({
  component,
  pose,
  current = 0,
  reading,
  measured = {},
  running = false,
  highlighted = false,
  ledGlow = 1,
  pinVoltages,
}: {
  component: Component
  pose: NonNullable<SymbolProps["pose"]>
  current?: number
  reading?: string
  ledGlow?: boolean | number
  highlighted?: boolean
  measured?: SymbolProps["measured"]
  running?: boolean
  pinVoltages?: Frame["pinVoltages"][string]
}) {
  const gradientId = useId()
  if (!Object.hasOwn(symbols, component.kind))
    throw new Error(`Unsupported React symbol: ${component.kind}`)
  const View = symbols[component.kind as keyof typeof symbols]
  const drawingScale =
    core.catalog.definitions[component.kind].drawingScale ?? 1
  const isGraphic = core.catalog.graphic(component.kind)
  const pins = pinVoltages && !isGraphic
    ? Object.entries(core.catalog.componentPins(component))
    : []
  let stroke: string | undefined
  let gradient: React.ReactNode
  // A single gradient represents the voltage along a two-terminal symbol.
  if (pins.length === 1 || pins.length === 2) {
    const [[firstPin, [x1, y1]], [lastPin, [x2, y2]] = pins[0]] = pins
    const firstVoltage = pinVoltages?.[firstPin] ?? NaN
    const lastVoltage = pinVoltages?.[lastPin] ?? NaN
    if (Number.isFinite(firstVoltage) && Number.isFinite(lastVoltage)) {
      const firstColour = voltageColour(firstVoltage)
      const lastColour = voltageColour(lastVoltage)
      if (firstColour === lastColour) {
        stroke = firstColour
      } else if (x1 !== x2 || y1 !== y2) {
        stroke = `url(#${gradientId})`
        gradient = (
          <defs>
            <linearGradient
              id={gradientId}
              gradientUnits="userSpaceOnUse"
              x1={x1 / drawingScale}
              y1={y1 / drawingScale}
              x2={x2 / drawingScale}
              y2={y2 / drawingScale}
            >
              <stop offset="0" stopColor={firstColour} />
              <stop offset="1" stopColor={lastColour} />
            </linearGradient>
          </defs>
        )
      }
    }
  }
  const pinPositions =
    core.catalog.counterKind(component.kind) ||
    core.catalog.displayChipKind(component.kind) ||
    core.catalog.discreteChipKind(component.kind) ||
    ["opampReal", "comparator", "subcircuit", "dFlipFlop", "jkFlipFlop", "tFlipFlop"].includes(component.kind) ||
    core.catalog.gateKind(component.kind)
    ? Object.fromEntries(
        Object.entries(core.catalog.componentPins(component)).map(
          ([pin, [x, y]]) => [pin, [x / drawingScale, y / drawingScale] as const]
        )
      )
    : undefined
  return (
    <g
      transform={`scale(${drawingScale})`}
      stroke={stroke}
      style={
        {
          strokeWidth: `calc(var(--symbol-stroke, 6.25px) / ${drawingScale})`,
          "--symbol-text-scale": isGraphic ? 1 : 1.25,
        } as React.CSSProperties
      }
    >
      {gradient}
      <View
        pinPositions={pinPositions}
        parameters={component.parameters}
        pose={pose}
        current={current}
        reading={reading}
        measured={measured}
        running={running}
        highlighted={highlighted}
        glow={ledGlow}
        graphicSize={
          isGraphic
            ? core.geometry.graphicSize(component)
            : undefined
        }
      />
    </g>
  )
}

function PotentiometerValues({ component, pose }: {
  component: Component
  pose: CircuitDocument["layout"]["components"][string]
}) {
  const pins = core.catalog.componentPins(component)
  const resistance = Number(component.parameters.resistance)
  const position = Number(component.parameters.position)
  const segments = [["a", position], ["b", 1 - position]] as const
  return (
    <g fill="currentColor" stroke="none" opacity={0.7} pointerEvents="none">
      {segments.map(([pin, fraction]) => {
        const [x, y] = core.geometry.rotateOffset(
          pins[pin][0] * (pose.mirror ? -1 : 1),
          35,
          pose.rotation
        )
        return (
          <text
            key={pin}
            x={pose.x + x}
            y={pose.y + y}
            textAnchor={x < 0 ? "end" : "start"}
            dominantBaseline="central"
            fontSize={32}
          >
            {format(resistance * fraction, "Ω")}
          </text>
        )
      })}
    </g>
  )
}

export const SymbolLayer = memo(function SymbolLayer({
  document,
  selected,
  highlighted,
  frame,
  sliderPreview,
  showVoltage = false,
  running = false,
  ledGlow = 1,
}: {
  document: CircuitDocument
  selected: string[]
  highlighted?: ReadonlySet<string>
  frame?: Frame | null
  ledGlow?: boolean | number
  sliderPreview?: SliderAdjustment[] | null
  showVoltage?: boolean
  running?: boolean
}) {
  const [hoveredLed, setHoveredLed] = useState<string | null>(null)
  const previewsByComponent = useMemo(() => {
    const previews = new Map<string, SliderAdjustment[]>()
    for (const change of sliderPreview ?? []) {
      const entries = previews.get(change.id) ?? []
      entries.push(change)
      previews.set(change.id, entries)
    }
    return previews
  }, [sliderPreview])
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth={6.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {document.electrical.components.map((component) => {
        const pose = document.layout.components[component.id]
        const isSelected = selected.includes(component.id)
        const scopeHighlighted = highlighted?.has(component.id)
        const current = frame?.componentCurrents?.[component.id] ?? 0
        const pinVoltages = frame?.pinVoltages[component.id]
        const measured = {
          ...frame?.componentMeasurements?.[component.id],
          voltage: pinVoltages?.in ?? NaN,
          controlVoltage: pinVoltages?.control ?? null,
        }
        const previews = previewsByComponent.get(component.id)?.filter(({ kind }) => kind === component.kind)
        const displayComponent = previews?.length ? structuredClone(component) : component
        for (const preview of previews ?? [])
          setProperty(displayComponent.parameters, sliderField(preview), preview.value)
        const value = sheetValue(displayComponent, {
          pinVoltages,
          measurement: measured,
        })
        return (
          <g
            key={component.id}
            className={
              scopeHighlighted
                ? "text-primary"
                : isSelected
                  ? "text-blue-600 dark:text-blue-400"
                  : undefined
            }
            style={
              {
                "--symbol-stroke":
                  scopeHighlighted || isSelected ? "9.375px" : "6.25px",
              } as React.CSSProperties
            }
          >
            <g
              data-symbol-body={component.id}
              onPointerEnter={
                component.kind === "led"
                  ? () => setHoveredLed(component.id)
                  : undefined
              }
              onPointerLeave={
                component.kind === "led" ? () => setHoveredLed(null) : undefined
              }
              data-symbol-hit-area={
                core.catalog.switchKind(component.kind) ||
                ["analogSwitch", "analogSpdtSwitch"].includes(component.kind)
                  ? "bounds"
                  : undefined
              }
              data-symbol-hit-top={
                component.kind === "switch" ? -50 : undefined
              }
              transform={`translate(${pose.x} ${pose.y}) rotate(${pose.rotation}) scale(${pose.mirror ? -1 : 1} 1)`}
            >
              <SymbolBody
                component={displayComponent}
                pose={pose}
                current={current}
                reading={component.kind === "testPoint" ? value : undefined}
                measured={measured}
                running={running}
                highlighted={isSelected || hoveredLed === component.id}
                ledGlow={ledGlow}
                pinVoltages={
                  showVoltage && !isSelected && !scopeHighlighted ? pinVoltages : undefined
                }
              />
            </g>
            {/* Sheet labels are positioned outside the symbol's pose transform. */}
            {displayComponent.kind === "potentiometer" &&
              displayComponent.parameters.showValues === true && (
                <PotentiometerValues component={displayComponent} pose={pose} />
              )}
            {component.kind !== "testPoint" &&
              !core.catalog.graphic(component.kind) && value && (
                <SheetLabel pose={pose} kind={component.kind}>
                  {value}
                </SheetLabel>
              )}
          </g>
        )
      })}
    </g>
  )
})
