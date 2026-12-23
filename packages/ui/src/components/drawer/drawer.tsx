'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useState, useRef, type ReactNode } from 'react'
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
    start = useRef(0)
  const horizontal = side === 'left' || side === 'right'
  function change(v: boolean) {
    set(v)
    onOpenChange?.(v)
  }
  return (
    <Sheet open={open ?? local} onOpenChange={change}>
      <SheetTrigger {...motionProps(motion)}>{trigger}</SheetTrigger>
      <SheetContent
        {...motion}
        aria-describedby={undefined}
        side={side}
        className={cn(
          'komponents pb-[max(1.5rem,env(safe-area-inset-bottom))]',
          side === 'bottom' && 'rounded-t-lg',
          side === 'top' && 'rounded-b-lg',
          className,
        )}
      >
        {swipe && (
          <div
            aria-hidden
            className="komponents touch-none cursor-grab py-3 flex justify-center"
            onPointerDown={(e) => {
              start.current = horizontal ? e.clientX : e.clientY
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerUp={(e) => {
              if (
                e.currentTarget.hasPointerCapture(e.pointerId) &&
                ((horizontal ? e.clientX : e.clientY) - start.current) *
                  (side === 'left' || side === 'top' ? -1 : 1) >
                  48
              )
                change(false)
            }}
          >
            <span className="komponents h-1 w-12 rounded-full bg-muted-foreground" />
          </div>
        )}
        <SheetTitle>{title}</SheetTitle>
        {children}
        <SheetClose>Done</SheetClose>
      </SheetContent>
    </Sheet>
  )
}
