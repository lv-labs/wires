import { Chip } from "../svg";
import type { SymbolProps } from "../svg";

export const kind = "tFlipFlop";
export const metadata = {
  prefix: "U",
  name: "T flip-flop",
  pins: {
    T: [-150, -100],
    clock: [-150, 0],
    Q: [150, -100],
    Qn: [150, 100],
  },
  parameters: {
    highVoltage: 5,
    initialState: false,
  },
} as const;

export function Symbol({ pinPositions = metadata.pins, pose }: SymbolProps) {
  return (
    <Chip
      pins={pinPositions}
      labels={{ Qn: "Q", reset: "R", set: "S" }}
      overlined={["Qn"]}
      clocks={["clock"]}
      pose={pose}
    />
  );
}
