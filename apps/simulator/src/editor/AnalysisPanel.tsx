import { useId, useLayoutEffect, useRef } from "react"
import type { ReactNode } from "react"
import { XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AnalysisPanel({
  title,
  closeLabel,
  onClose,
  children,
}: {
  title: string
  closeLabel: string
  onClose: () => void
  children: ReactNode
}) {
  const heading = useId()
  const closeButton = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => {
    const button = closeButton.current
    const owner = button?.ownerDocument
    const trigger = owner?.activeElement
    button?.focus({ preventScroll: true })
    return () => {
      requestAnimationFrame(() => {
        if (
          owner?.activeElement === owner?.body &&
          trigger instanceof HTMLElement
        )
          trigger.focus({ preventScroll: true })
      })
    }
  }, [])

  return (
    <aside
      aria-labelledby={heading}
      className="flex min-h-0 min-w-0 flex-1 flex-col bg-popover text-xs/relaxed text-popover-foreground"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || event.defaultPrevented) return
        event.stopPropagation()
        onClose()
      }}
    >
      <header className="flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2">
        <h2 id={heading} className="min-w-0 text-sm font-medium break-words">
          {title}
        </h2>
        <Button
          ref={closeButton}
          type="button"
          size="icon-sm"
          variant="ghost"
          aria-label={closeLabel}
          onClick={onClose}
        >
          <XIcon aria-hidden="true" />
        </Button>
      </header>
      <div className="grid min-h-0 content-start gap-3 overflow-y-auto p-3">
        {children}
      </div>
    </aside>
  )
}
