import { Lead, UprightText } from "../svg";
import type { SymbolProps } from "../svg";

export const kind = "busInput";
export const metadata = {
  prefix: "BUS",
  name: "Bus Input",
  pins: { bus: [150, 0] },
  parameters: { bits: 4, value: 0, highVoltage: 5, lowVoltage: 0 },
} as const;
export const output = {
  type: "bli",
  sign: null,
  fields: {
    bits: { label: "Bus width", type: "number", integer: true, min: 2, max: 32 },
    value: { label: "Value", type: "number", integer: true, min: 0, max: 4294967295 },
    highVoltage: { label: "High voltage · V", type: "number" },
    lowVoltage: { label: "Low voltage · V", type: "number" },
  },
};

export function Symbol({ parameters, pinPositions = metadata.pins, pose }: SymbolProps) {
  return (
    <>
      <rect x={-100} y={-45} width={200} height={90} rx={12} />
      <Lead from={pinPositions.bus} to={[100, 0]} />
      <UprightText pose={pose} textAnchor="middle" dominantBaseline="central" fontSize={24}>
        {String(parameters?.value ?? 0)}
      </UprightText>
    </>
  );
}
