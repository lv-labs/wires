import { DiscreteChip } from "../discreteChip";
import type { SymbolProps } from "../svg";

export const kind = "busSplitter";
export const metadata = {
  prefix: "BUS",
  name: "Bus Splitter",
  pins: { bus: [-150, -50], B0: [150, 100], B1: [150, 50], B2: [150, 0], B3: [150, -50] },
  parameters: { bits: 4 },
} as const;
export const output = {
  type: "433",
  sign: null,
  fields: {
    bits: { label: "Bus width", type: "number", integer: true, min: 2, max: 32 },
  },
};

export function Symbol({ pinPositions = metadata.pins, parameters, pose }: SymbolProps) {
  return <DiscreteChip pins={pinPositions} caption="Splitter" columns={2} rows={Number(parameters?.bits ?? 4)} pose={pose} />;
}
