'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useState, useRef, type ReactNode, type PointerEvent } from 'react'
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetClose } from '../sheet/sheet.js'
export type DrawerProps = MotionProps &
  Pick<ComponentProps<'div'>, 'className'> & {
    side?: 'bottom' | 'left' | 'right' | 'top'
    swipe?: boolean
    title: string
    trigger: ReactNode
    children: ReactNode
    open?: boolean
    onOpenChange?: (open: boolean) => void
  }
export function Drawer({
  side = 'bottom',
  title,
  trigger,
  children,
  swipe = true,
  open,
  onOpenChange,
  className,
  ...motion
}: DrawerProps) {
  const [local, set] = useState(false),
    drag = useRef<{ id: number; start: number; distance: number } | null>(null)
  const horizontal = side === 'left' || side === 'right'
  const sign = side === 'left' || side === 'top' ? -1 : 1
  const position = (e: PointerEvent) => (horizontal ? e.clientX : e.clientY)
  function begin(e: PointerEvent<HTMLDivElement>) {
    if (
      !swipe ||
      !e.isPrimary ||
      e.button !== 0 ||
      (e.target as Element).closest(
        'button,input,textarea,select,a,[contenteditable],[data-no-drag]',
      )
    )
      return
    const panel = e.currentTarget
    panel.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, start: position(e), distance: 0 }
    panel.dataset.dragging = 'true'
    panel.dataset.touched = 'true'
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const active = drag.current
    if (!active || active.id !== e.pointerId) return
    const panel = e.currentTarget
    const size = horizontal ? panel.offsetWidth : panel.offsetHeight
    active.distance = Math.min(size, Math.max(0, sign * (position(e) - active.start)))
    const shift = sign * active.distance + 'px'
    panel.style.setProperty('--drawer-offset', horizontal ? shift + ' 0' : '0 ' + shift)
  }
  function finish(e: PointerEvent<HTMLDivElement>, cancel = false) {
    const active = drag.current
    if (!active || active.id !== e.pointerId) return
    const panel = e.currentTarget
    drag.current = null
    delete panel.dataset.dragging
    if (
      !cancel &&
      active.distance >= Math.min(56, (horizontal ? panel.offsetWidth : panel.offsetHeight) * 0.3)
    ) {
      panel.style.setProperty('--drawer-release', panel.style.getPropertyValue('--drawer-offset'))
      change(false)
    }
    panel.style.removeProperty('--drawer-offset')
  }
  function change(v: boolean) {
    set(v)
    onOpenChange?.(v)
  }
  return (
    <Sheet open={open ?? local} onOpenChange={change}>
      <SheetTrigger {...motionProps(motion)}>{trigger}</SheetTrigger>
      <SheetContent
        motion={motion.motion === false ? false : 'fade'}
        motionDuration={motion.motionDuration}
        data-edge={side}
        onPointerDown={begin}
        onPointerMove={move}
        onPointerUp={(e) => finish(e)}
        onPointerCancel={(e) => finish(e, true)}
        onLostPointerCapture={(e) => finish(e, true)}
        aria-describedby={undefined}
        side={side}
        className={cn(
          'komponents k-drawer overflow-hidden pb-[max(1.5rem,env(safe-area-inset-bottom))]',
          swipe && 'select-none',
          swipe && horizontal && 'touch-pan-y',
          side === 'left' && 'rounded-r-lg pr-9',
          side === 'right' && 'rounded-l-lg pl-9',
          side === 'bottom' && 'rounded-t-lg pt-9',
          side === 'top' && 'rounded-b-lg pb-9',
          className,
        )}
      >
        {swipe && (
          <div
            aria-hidden
            data-drawer-handle=""
            className={cn(
              'komponents absolute touch-none cursor-grab active:cursor-grabbing flex justify-center items-center',
              horizontal ? 'inset-y-0 w-8' : 'inset-x-0 h-8',
              { left: 'right-0', right: 'left-0', top: 'bottom-0', bottom: 'top-0' }[side],
            )}
          >
            <span
              className={cn(
                'komponents rounded-full bg-muted-foreground',
                horizontal ? 'w-1 h-12' : 'h-1 w-12',
              )}
            />
          </div>
        )}
        <SheetTitle className={swipe ? 'touch-none cursor-grab' : undefined}>{title}</SheetTitle>
        <div className="komponents k-scroll min-h-0 overflow-auto select-text touch-pan-y">
          {children}
        </div>
        <SheetClose>Done</SheetClose>
      </SheetContent>
    </Sheet>
  )
}
