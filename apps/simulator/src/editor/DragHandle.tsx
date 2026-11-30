import { createContext, useContext, useRef } from "react"
import type { CSSProperties, PointerEvent, ReactNode } from "react"

type Gestures = { begin: () => void; end: () => void }
const DragGestures = createContext<Gestures | null>(null)

export function DragHandleGestures({
  value,
  children,
}: {
  value: Gestures
  children: ReactNode
}) {
  return <DragGestures.Provider value={value}>{children}</DragGestures.Provider>
}

/** Pointer capture keeps resizing local, including when the pointer leaves the handle. */
export function DragHandle({
  label,
  orientation,
  className,
  style,
  controls,
  range,
  onStart,
  onDelta,
  onKey,
  onFinish,
  children,
}: {
  label: string
  orientation?: "horizontal" | "vertical"
  className: string
  style?: CSSProperties
  controls?: string
  range?: { value: number; min: number; max: number }
  onStart: (
    element: HTMLDivElement,
    event: PointerEvent<HTMLDivElement>
  ) => void
  onDelta: (x: number, y: number, event: PointerEvent<HTMLDivElement>) => void
  onKey: (key: string) => void
  onFinish?: (cancelled: boolean) => void
  children?: ReactNode
}) {
  const gestures = useContext(DragGestures)
  const origin = useRef<{ x: number; y: number; pointerId: number } | null>(
    null
  )
  function end(event: PointerEvent<HTMLDivElement>) {
    if (origin.current?.pointerId !== event.pointerId) return
    origin.current = null
    onFinish?.(event.type === "pointercancel")
    gestures?.end()
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId)
  }
  return (
    <div
      role={orientation ? "separator" : "button"}
      aria-label={label}
      aria-orientation={orientation}
      aria-controls={controls}
      aria-valuenow={range?.value}
      aria-valuemin={range?.min}
      aria-valuemax={range?.max}
      tabIndex={0}
      className={className}
      style={style}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        event.preventDefault()
        event.stopPropagation()
        event.currentTarget.focus()
        gestures?.begin()
        onStart(event.currentTarget, event)
        origin.current = {
          x: event.clientX,
          y: event.clientY,
          pointerId: event.pointerId,
        }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => {
        if (origin.current?.pointerId === event.pointerId)
          onDelta(
            event.clientX - origin.current.x,
            event.clientY - origin.current.y,
            event
          )
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onLostPointerCapture={() => {
        if (origin.current) {
          onFinish?.(true)
          gestures?.end()
        }
        origin.current = null
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && origin.current) {
          event.preventDefault()
          event.stopPropagation()
          const pointerId = origin.current.pointerId
          origin.current = null
          onFinish?.(true)
          gestures?.end()
          if (event.currentTarget.hasPointerCapture(pointerId))
            event.currentTarget.releasePointerCapture(pointerId)
          return
        }
        if (!event.key.startsWith("Arrow")) return
        event.preventDefault()
        event.stopPropagation()
        onKey(event.key)
      }}
    >
      {children}
    </div>
  )
}
