import { Lead, UprightText } from "./svg";
import type { Pin, SymbolProps } from "./svg";

export function DiscreteChip({
  pins,
  columns,
  rows,
  caption,
  captionBetweenRows = false,
  labels = {},
  inverted = [],
  clocks = [],
  overlined = ["Qn"],
  pose,
}: {
  pins: Record<string, Pin>;
  columns: number;
  rows: number;
  caption: string;
  captionBetweenRows?: boolean;
  labels?: Record<string, string>;
  inverted?: readonly string[];
  clocks?: readonly string[];
  overlined?: readonly string[];
  pose?: SymbolProps["pose"];
}) {
  const left = -50 * Math.floor((columns - 1) / 2) - 25;
  const top = -50 * Math.floor((rows - 1) / 2) - 25;
  const right = left + columns * 50;
  const bottom = top + rows * 50;
  const captionY = captionBetweenRows
    ? top + Math.min(50, (bottom - top) / 2)
    : Object.values(pins).some(([, y]) => y < top)
      ? (top + bottom) / 2
      : top + 9;
  const captionWidth = right - left - 16;
  const fitCaption = captionBetweenRows && Array.from(caption).length * 14 > captionWidth;
  return (
    <>
      <rect
        x={left}
        y={top}
        width={right - left}
        height={bottom - top}
        rx={8}
      />
      <UprightText
        pose={pose}
        x={(left + right) / 2}
        y={captionY}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={captionBetweenRows ? 19 : 13}
        textLength={fitCaption ? captionWidth : undefined}
        lengthAdjust={fitCaption ? "spacingAndGlyphs" : undefined}
      >
        {caption}
      </UprightText>
      {Object.entries(pins).map(([name, [x, y]]) => {
        const vertical = y > bottom || y < top;
        const verticalEdge = y < top ? top : bottom;
        const west = x < left;
        const side = west ? -1 : 1;
        const edge = west ? left : right;
        const bubble = inverted.includes(name);
        const clock = clocks.includes(name);
        const outward = vertical ? (y < top ? -1 : 1) : side;
        const at = (depth: number, across = 0): Pin => vertical
          ? [x + across, verticalEdge + outward * depth]
          : [edge + outward * depth, y + across];
        const [bubbleX, bubbleY] = at(6);
        const [labelX, labelY] = at(-(clock ? 20 : vertical ? (y < top ? 12 : 10) : 7));
        return (
          <g key={name}>
            <Lead
              from={[x, y]}
              to={at(bubble ? 12 : 0)}
            />
            {bubble && <circle cx={bubbleX} cy={bubbleY} r={6} />}
            {clock && <polyline points={[at(0, -7), at(-9), at(0, 7)].map(point => point.join(",")).join(" ")} fill="none" />}
            <UprightText
              pose={pose}
              x={labelX}
              y={labelY}
              textAnchor={vertical ? "middle" : west ? "start" : "end"}
              dominantBaseline="central"
              fontSize={17}
              overline={overlined.includes(name)}
            >
              {labels[name] ?? name}
            </UprightText>
          </g>
        );
      })}
    </>
  );
}
