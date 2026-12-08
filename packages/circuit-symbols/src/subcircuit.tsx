import { DiscreteChip } from "../discreteChip";
import type { SymbolProps } from "../svg";

export const kind = "subcircuit";
export const metadata = {
  drawingScale: 2,
  prefix: "X",
  name: "Subcircuit",
  pins: {},
  parameters: {},
} as const;

export function Symbol({ pinPositions = metadata.pins, parameters, pose }: SymbolProps) {
  const ports = (parameters?.ports ?? []) as { label: string; marking?: string }[];
  const circuit = parameters?.circuit as { title: string } | undefined;
  const labels: Record<string, string> = {};
  const markings = { clock: [] as string[], bubble: [] as string[], overbar: [] as string[] };
  ports.forEach(({ label, marking }, i) => {
    const pin = `p${i}`;
    const match = /^(CLK:|INV:|\/)/.exec(label)?.[0];
    const inferred = label === "CLK" || match === "CLK:" ? "clock" : match === "INV:" ? "bubble" : match === "/" ? "overbar" : "none";
    labels[pin] = label === "CLK" && marking === undefined ? "" : label.slice(match?.length ?? 0);
    const style = marking ?? inferred;
    if (style === "clock" || style === "bubble" || style === "overbar") markings[style].push(pin);
  });
  return (
    <DiscreteChip
      pins={pinPositions}
      columns={Number(parameters?.columns ?? 2)}
      rows={Number(parameters?.rows ?? 2)}
      labels={labels}
      clocks={markings.clock}
      inverted={markings.bubble}
      overlined={markings.overbar}
      caption={parameters?.showName === false ? "" : circuit?.title ?? String(parameters?.name ?? "Subcircuit")}
      captionBetweenRows
      pose={pose}
    />
  );
}
