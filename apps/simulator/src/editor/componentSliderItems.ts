import type { Component, PropertySlider } from "./core"
import type { SliderItem } from "./SliderList"
import { format } from "./componentValue"
import {
  componentSliders,
  hasSlider,
  linkedSliderPosition,
  linkedSliderValue,
  potPositionRange,
  sliderPropertyValue,
} from "./componentSliders"

export function componentSliderItems(
  allComponents: Component[],
  propertySliders: PropertySlider[]
): SliderItem[] {
  const components = allComponents.filter(hasSlider)

  const names = new Map<string, string>()
  const counts = new Map<string, number>()
  for (const component of components) {
    const base =
      String(component.parameters.label ?? "").trim() ||
      componentSliders[component.kind].defaultLabel
    const count = (counts.get(base) ?? 0) + 1
    counts.set(base, count)
    names.set(component.id, count === 1 ? base : `${base} ${count}`)
  }

  const propertyItems = propertySliders.flatMap((config): SliderItem[] => {
    const component = allComponents.find(({ id }) => id === config.componentId)
    const value = component && sliderPropertyValue(component.parameters, config.field)
    if (!component || value === undefined) return []
    return [
      {
        ...config,
        ...(config.linked ? { min: 0, max: 1, step: .01 } : {}),
        id: `property:${config.id}`,
        component,
        value: config.linked ? linkedSliderPosition(config, value) : value,
        config,
        displayValue: (number) => format(config.linked
          ? linkedSliderValue(number, { ...config, step: config.linked.step })
          : number),
      },
    ]
  })
  return [
    ...propertyItems,
    ...components.map((component): SliderItem => {
      const isVoltage = component.kind === "variableVoltage"
      const { field } = componentSliders[component.kind]
      const min = isVoltage
        ? Number(component.parameters.minVoltage)
        : component.kind === "potentiometer"
          ? potPositionRange.min
          : 0
      const max = isVoltage
        ? Number(component.parameters.maxVoltage)
        : component.kind === "potentiometer"
          ? potPositionRange.max
          : 1
      return {
        id: component.id,
        component,
        field,
        label: names.get(component.id) ?? "Slider",
        min,
        max,
        step: Math.max(Number.MIN_VALUE, Math.abs(max - min) / 1000),
        value: Number(component.parameters[field]),
        displayValue: (number) =>
          isVoltage
            ? format(number, "V")
            : component.kind === "thermistor"
              ? `${Math.round(Number(component.parameters.minTemperature) + number * (Number(component.parameters.maxTemperature) - Number(component.parameters.minTemperature)))} °C`
              : component.kind === "photoresistor"
                ? format(10000 * number + 0.1, "lx")
                : `${Number((number * 100).toPrecision(4))}%`,
      }
    }),
  ]
}
