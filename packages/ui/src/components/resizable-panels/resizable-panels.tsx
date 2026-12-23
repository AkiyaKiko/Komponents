'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useState, useEffect, useRef, type ReactNode } from 'react'
export type ResizablePanelsProps = MotionProps &
  Pick<ComponentProps<'div'>, 'className'> & {
    vertical?: boolean
    initialSize?: number
    minSize?: number
    maxSize?: number
    collapsible?: boolean
    storageKey?: string
    first: ReactNode
    second: ReactNode
  }
export function ResizablePanels({
  vertical,
  initialSize = 40,
  minSize = 10,
  maxSize = 90,
  collapsible,
  storageKey,
  first,
  second,
  className,
  ...motion
}: ResizablePanelsProps) {
  const root = useRef<HTMLDivElement>(null)
  const min = Math.max(0, Math.min(100, minSize)),
    max = Math.max(min, Math.min(100, maxSize))
  const [size, set] = useState(initialSize)
  const last = useRef(initialSize)
  useEffect(() => {
    try {
      const saved = storageKey ? localStorage.getItem(storageKey) : null
      if (saved !== null && Number.isFinite(+saved)) set(+saved)
    } catch {
      /* Storage is optional. */
    }
  }, [storageKey])
  const clamp = (n: number) => Math.max(min, Math.min(max, n))
  const current = collapsible && size === 0 ? 0 : clamp(size)
  function resize(n: number) {
    const next = collapsible && n <= 0 ? 0 : clamp(n)
    if (next > 0) last.current = next
    set(next)
    try {
      if (storageKey) localStorage.setItem(storageKey, String(next))
    } catch {
      /* Private browsing. */
    }
  }
  function toggle() {
    if (collapsible) resize(current ? 0 : last.current || 40)
  }
  return (
    <div
      ref={root}
      {...motionProps(motion)}
      className={cn(
        'komponents flex overflow-hidden w-96 max-w-full h-56 bg-card text-foreground rounded-lg border border-solid border-border',
        vertical && 'flex-col',
        className,
      )}
    >
      <div
        inert={!current}
        className="komponents k-scroll overflow-auto shrink-0 bg-muted"
        style={{ flexBasis: 'calc((100% - 12px) * ' + current / 100 + ')' }}
      >
        {first}
      </div>
      <div
        role="separator"
        aria-label="Resize panes"
        aria-orientation={vertical ? 'horizontal' : 'vertical'}
        aria-valuenow={Math.round(current)}
        aria-valuemin={collapsible ? 0 : min}
        aria-valuemax={max}
        tabIndex={0}
        className={cn(
          'komponents flex items-center justify-center shrink-0 touch-none select-none bg-border hover:bg-accent focus-visible:outline-ring focus-visible:-outline-offset-2',
          vertical ? 'h-3 cursor-row-resize' : 'w-3 cursor-col-resize',
        )}
        onDoubleClick={toggle}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
          const box = root.current!.getBoundingClientRect()
          const n =
            100 *
            (vertical
              ? (e.clientY - box.top) / (box.height - 12)
              : (e.clientX - box.left) / (box.width - 12))
          resize(n < min / 2 && collapsible ? 0 : n)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && collapsible) toggle()
          else if (e.key === 'Home') resize(min)
          else if (e.key === 'End') resize(max)
          else if (e.key === (vertical ? 'ArrowUp' : 'ArrowLeft')) resize(current - 2)
          else if (e.key === (vertical ? 'ArrowDown' : 'ArrowRight')) resize(current + 2)
          else return
          e.preventDefault()
        }}
      >
        <span
          className={cn(
            'komponents bg-muted-foreground rounded-full',
            vertical ? 'w-7 h-1' : 'w-1 h-7',
          )}
        />
      </div>
      <div className="komponents k-scroll overflow-auto flex-1">{second}</div>
    </div>
  )
}
