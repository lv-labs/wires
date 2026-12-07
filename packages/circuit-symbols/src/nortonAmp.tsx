import { AnalogAmplifier } from "../analogAmplifier";
import type { SymbolProps } from "../svg";

export const kind = "nortonAmp";
export const metadata = {
  name: "Norton amplifier (LM3900)",
  prefix: "U",
  pins: {
    plus: [-150, -50],
    minus: [-150, 50],
    out: [150, 0],
  },
  parameters: {
    swapInputs: true,
  },
} as const;
export const output = {
  type: "nor",
  fields: {
    swapInputs: {
      label: "Swap inputs",
      type: "boolean",
    },
  },
  sign: null,
};

export function Symbol({ pinPositions = metadata.pins, pose }: SymbolProps) {
  return (
    <>
      <AnalogAmplifier pins={pinPositions} pose={pose} />
      <circle cx={-20} r={16} />
      <path
        d="M -20 -8 l 7 12 h -14 Z"
        transform={
          pinPositions.plus[1] > pinPositions.minus[1] ? "scale(1 -1)" : undefined
        }
        fill="currentColor"
        stroke="none"
      />
    </>
  );
}
