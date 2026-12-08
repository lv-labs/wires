import type { CircuitDocument, Component, PropertySlider, PropertySliderTarget } from "./core"
import type { SliderItem } from "./SliderList"

export const componentSliders = {
  variableVoltage: {
    field: "voltage",
    defaultLabel: "Voltage",
    historyLabel: "Adjust variable voltage",
  },
  potentiometer: {
    field: "position",
    defaultLabel: "Potentiometer",
    historyLabel: "Adjust potentiometer wiper",
  },
  photoresistor: {
    field: "position",
    defaultLabel: "Light Brightness",
    historyLabel: "Adjust light brightness",
  },
  thermistor: {
    field: "position",
    defaultLabel: "Temperature",
    historyLabel: "Adjust temperature",
  },
} as const

export type SliderKind = keyof typeof componentSliders

export function hasSlider<T extends { kind: string }>(
  component: T
): component is T & { kind: SliderKind } {
  return Object.hasOwn(componentSliders, component.kind)
}

export type SliderAdjustment = {
  kind: string
  field?: string
  id: string
  value: number
}

export function sliderField(adjustment: SliderAdjustment): string {
  if (adjustment.field) return adjustment.field
  if (hasSlider(adjustment)) return componentSliders[adjustment.kind].field
  throw new Error("Missing slider property")
}

export function setProperty(
  parameters: Component["parameters"],
  path: string,
  value: number
) {
  const keys = path.split(".")
  let target = parameters
  for (const key of keys.slice(0, -1))
    target = target[key] as Component["parameters"]
  target[keys[keys.length - 1]] = value
}

// Keep both pot track sections resistive; exact endpoints create ideal shorts.
export const potPositionRange = { min: 0.001, max: 0.999 } as const

export function clampSliderValue(kind: string, field: string, value: number) {
  if (["photoresistor", "thermistor"].includes(kind) && field === "position")
    return Math.max(0, Math.min(1, value))
  return kind === "potentiometer" && field === "position"
    ? Math.max(potPositionRange.min, Math.min(potPositionRange.max, value))
    : value
}

// Slider position always increases left→right, even for descending voltage ranges.
export function sliderPosition(
  value: number,
  left: number,
  right: number,
  logarithmic = false
) {
  if (logarithmic && left > 0 && right > left)
    return (
      (Math.log(Math.max(left, value)) - Math.log(left)) /
      (Math.log(right) - Math.log(left))
    )
  const position = (value - left) / (right - left)
  return position === 0 ? 0 : position
}
export function sliderVoltage(
  position: number,
  left: number,
  right: number,
  logarithmic = false
) {
  if (logarithmic && left > 0 && right > left) {
    if (position <= 0) return left
    if (position >= 1) return right
    return Math.exp(
      Math.log(left) + position * (Math.log(right) - Math.log(left))
    )
  }
  return left + position * (right - left)
}

export function logarithmicSliderValue(
  position: number,
  min: number,
  max: number,
  step: number
) {
  if (position <= 0) return min
  if (position >= 1) return max
  const value = sliderVoltage(position, min, max, true)
  return Math.max(
    min,
    Math.min(max, min + Math.round((value - min) / step) * step)
  )
}

export function linkedSliderValue(position: number, target: PropertySliderTarget) {
  const { min, max, step, logarithmic } = target
  const value = logarithmic && max < min
    ? sliderVoltage(1 - position, max, min, true)
    : sliderVoltage(position, min, max, logarithmic)
  const stepped = step ? min + Math.round((value - min) / step) * step : value
  return Math.max(Math.min(min, max), Math.min(Math.max(min, max), stepped))
}

export function linkedSliderPosition(config: PropertySlider, value: number) {
  const group = config.linked
  if (group?.position !== undefined && linkedSliderValue(group.position / 100, { ...config, step: group.step }) === value)
    return group.position / 100
  const inferred = config.logarithmic && config.max < config.min
    ? 1 - sliderPosition(value, config.max, config.min, true)
    : sliderPosition(value, config.min, config.max, config.logarithmic)
  return Math.max(0, Math.min(100, Math.trunc(inferred * 100 + 1e-9))) / 100
}

export function sliderPropertyValue(parameters: Component["parameters"], field: string) {
  let value: unknown = parameters
  for (const key of field.split(".")) {
    if (!value || typeof value !== "object" || !Object.hasOwn(value, key)) return undefined
    value = (value as Component["parameters"])[key]
  }
  return typeof value === "number" && Number.isFinite(value) ? value : undefined
}

export function sliderChanges(document: CircuitDocument, item: SliderItem, value: number): SliderAdjustment[] {
  const config = item.config
  const group = config?.linked
  const position = Math.round(value * 100) / 100
  const targets = group && config
    ? [{ ...config, step: group.step }, ...group.targets].map(target => ({
        id: target.componentId,
        field: target.field,
        value: linkedSliderValue(position, target),
      }))
    : [{ id: item.component.id, field: item.field, value }]
  const components = new Map(document.electrical.components.map(component => [component.id, component]))
  return targets.flatMap(target => {
    const component = components.get(target.id)
    if (!component || sliderPropertyValue(component.parameters, target.field) === undefined) return []
    return [{
      ...target,
      kind: component.kind,
      value: clampSliderValue(component.kind, target.field, target.value),
    }]
  })
}

export function applySliderChanges(document: CircuitDocument, changes: SliderAdjustment[]) {
  const components = new Map(document.electrical.components.map(component => [component.id, component]))
  for (const change of changes) {
    const component = components.get(change.id)
    if (component?.kind === change.kind)
      setProperty(component.parameters, sliderField(change), change.value)
  }
}

export function applySliderSetting(document: CircuitDocument, item: SliderItem, value: number) {
  const changes = sliderChanges(document, item, value)
  if (!changes.some(({ id, field }) => id === item.component.id && field === item.field))
    throw new Error("The slider’s property could not be found.")
  applySliderChanges(document, changes)
  const group = document.layout.propertySliders?.find(({ id }) => id === item.config?.id)?.linked
  if (group) group.position = Math.round(value * 100)
}
