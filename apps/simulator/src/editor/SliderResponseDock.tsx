import { useId, useRef, useState } from "react"
import type { CSSProperties, ReactNode } from "react"
import { DragHandle } from "./DragHandle"

const limits = { min: 24, max: 70 }

export function SliderResponseDock({
  children,
  panel,
}: {
  children: ReactNode
  panel: ReactNode
}) {
  const [width, setWidth] = useState(32)
  const [height, setHeight] = useState(48)
  const dock = useRef<HTMLDivElement>(null)
  const drag = useRef({ initial: 0, span: 0 })
  const panelId = useId()

  function resizeHandle(axis: "width" | "height") {
    const horizontal = axis === "width"
    const amount = horizontal ? width : height
    const setAmount = horizontal ? setWidth : setHeight
    const decrease = horizontal ? "ArrowRight" : "ArrowDown"
    const increase = horizontal ? "ArrowLeft" : "ArrowUp"
    function resize(next: number) {
      setAmount(Math.min(limits.max, Math.max(limits.min, Math.round(next))))
    }
    return (
      <DragHandle
        label={`Resize analysis panel ${axis}`}
        orientation={horizontal ? "vertical" : "horizontal"}
        controls={panelId}
        range={{ ...limits, value: amount }}
        className={
          horizontal
            ? "hidden w-2 shrink-0 cursor-col-resize touch-none items-center justify-center bg-border/50 hover:bg-primary/30 focus-visible:bg-primary/30 md:flex"
            : "flex h-2 shrink-0 cursor-row-resize touch-none items-center justify-center bg-border/50 hover:bg-primary/30 focus-visible:bg-primary/30 md:hidden"
        }
        onStart={() => {
          drag.current = {
            initial: amount,
            span: dock.current?.getBoundingClientRect()[axis] ?? 0,
          }
        }}
        onDelta={(x, y) => {
          const { initial, span } = drag.current
          if (span) resize(initial - ((horizontal ? x : y) / span) * 100)
        }}
        onFinish={(cancelled) => {
          if (cancelled) resize(drag.current.initial)
        }}
        onKey={(key) => {
          if (key === decrease) resize(amount - 3)
          if (key === increase) resize(amount + 3)
        }}
      >
        <span
          aria-hidden="true"
          className={
            horizontal
              ? "h-6 w-0.5 rounded bg-muted-foreground/60"
              : "h-0.5 w-6 rounded bg-muted-foreground/60"
          }
        />
      </DragHandle>
    )
  }

  return (
    <div ref={dock} className="flex min-h-0 flex-1 flex-col md:flex-row">
      {children}
      {panel && (
        <div
          data-slider-response-dock=""
          className="flex h-[var(--response-height)] min-h-0 min-w-0 shrink-0 flex-col md:h-auto md:w-[var(--response-width)] md:flex-row"
          style={
            {
              "--response-width": `${width}%`,
              "--response-height": `${height}%`,
            } as CSSProperties
          }
        >
          {resizeHandle("width")}
          {resizeHandle("height")}
          <div id={panelId} className="flex min-h-0 min-w-0 flex-1">
            {panel}
          </div>
        </div>
      )}
    </div>
  )
}
