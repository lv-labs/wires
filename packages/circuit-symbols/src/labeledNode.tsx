import { useLayoutEffect, useRef, useState } from "react";
import { Lead, UprightText } from "../svg";
import type { SymbolProps } from "../svg";

export const kind = "labeledNode";
export const metadata = {
  // Original 16-unit artwork, scaled to the 50-unit sheet grid.
  drawingScale: 3.125,
  prefix: "NET",
  name: "Labeled node",
  pins: {
    in: [-48, 0],
  },
  parameters: {
    name: "NET",
    boxStyle: "none",
    internal: false,
    scope: "legacy",
  },
} as const;

export const output = {
  type: "207",
  fields: {
    name: {
      label: "Net name",
      type: "string",
      maxLength: 80,
    },
    boxStyle: {
      label: "Box style",
      type: "string",
      maxLength: 6,
      choices: ["solid", "dashed", "none"],
      optional: true,
    },
    internal: { label: "Internal node", type: "boolean", optional: true },
    scope: {
      label: "Label type",
      type: "string",
      maxLength: 12,
      choices: ["legacy", "local", "hierarchical", "global"],
      optional: true,
    },
  },
  sign: null,
};

export function Symbol({
  parameters = metadata.parameters,
  pose,
}: SymbolProps) {
  const label = String(parameters.name ?? metadata.parameters.name);
  const global = parameters.scope === "global";
  const hierarchical = parameters.scope === "hierarchical";
  const local = !global && !hierarchical;
  const text = useRef<SVGTextElement>(null);
  const [width, setWidth] = useState(Array.from(label).length * 9);
  useLayoutEffect(() => {
    const measured = text.current?.getComputedTextLength();
    if (measured) setWidth(measured);
  }, [label]);

  const edge = -24;
  const textStart = global ? 14 : hierarchical ? 13 : 2;
  const textX = textStart + width / 2;
  // The tag follows the lead. Keep the text readable in each orientation.
  const rotation = pose?.rotation ?? 0;
  const mirror = pose?.mirror ?? false;
  const flipX = (rotation === 90 || rotation === 180) !== mirror;
  const flipY = flipX !== mirror;
  const textY = local ? (flipY ? 3 : -3) : 0;
  const tag = global
    ? `M 0 0 L 9 -10 H ${textStart + width + 5} V 10 H 9 Z`
    : "M 0 0 L 5 -5 H 10 V 5 H 5 Z";
  return (
    <>
      <Lead from={metadata.pins.in} to={[edge, 0]} />
      <g
        transform={`translate(${edge} 0)`}
        data-label-type={global ? "global" : hierarchical ? "hierarchical" : "local"}
      >
        {!local && <path d={tag} fill="none" stroke="currentColor" />}
        <UprightText
          ref={text}
          transform={`translate(${textX} ${textY}) scale(${flipX ? -1 : 1} ${flipY ? -1 : 1})`}
          textAnchor="middle"
          dominantBaseline={local ? "alphabetic" : "central"}
          fontFamily="Arial, sans-serif"
          fontSize={10}
        >
          {label}
        </UprightText>
      </g>
    </>
  );
}
