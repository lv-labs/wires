import { Chip } from "../svg";
import type { SymbolProps } from "../svg";

export const kind = "dFlipFlop";
export const metadata = {
  prefix: "U",
  name: "D flip-flop",
  pins: {
    D: [-150, -100],
    clock: [-150, 0],
    Q: [150, -100],
    Qn: [150, 100],
  },
  parameters: {
    highVoltage: 5,
    initialState: false,
  },
} as const;

export function Symbol({ pinPositions = metadata.pins, parameters, pose }: SymbolProps) {
  return (
    <Chip
      pins={pinPositions}
      labels={{ Qn: "Q", reset: "R", set: "S" }}
      bubbles={parameters?.invertReset ? ["reset", "set"] : []}
      overlined={["Qn"]}
      clocks={["clock"]}
      pose={pose}
    />
  );
}
