'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { ScrollArea as UI } from 'radix-ui'
import { listProps, type StaggerProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

export type ScrollAreaProps = StaggerProps &
  MotionProps &
  Props<'div'> & {
    scrollbar?: 'auto' | 'always' | 'hover' | 'scroll'
    viewportClassName?: string
  }
export function ScrollArea({
  className,
  style,
  scrollbar = 'auto',
  viewportClassName,
  children,
  dir,
  stagger,
  motion,
  exitMotion,
  motionDuration,
  motionVisible,
  onAnimationEnd,
  onAnimationStart,
  ...props
}: ScrollAreaProps) {
  const { children: items, ...root } = listProps({
    children,
    stagger,
    style,
    motion,
    exitMotion,
    motionDuration,
    motionVisible,
    onAnimationStart,
    onAnimationEnd,
  })
  return (
    <UI.Root
      type={scrollbar}
      dir={dir === 'rtl' || dir === 'ltr' ? dir : undefined}
      {...root}
      className={cn(
        'komponents relative overflow-hidden max-h-48 rounded-md border border-solid border-border bg-card text-foreground',
        className,
      )}
    >
      <UI.Viewport
        tabIndex={0}
        {...props}
        className={cn(
          'komponents box-border h-full w-full max-h-[inherit] rounded-[inherit] focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2',
          viewportClassName,
        )}
      >
        <div className="komponents p-4">{items}</div>
      </UI.Viewport>
      {(['vertical', 'horizontal'] as const).map((orientation) => (
        <UI.Scrollbar key={orientation} orientation={orientation} className="k-scroll-rail">
          <UI.Thumb className="k-scroll-handle" />
        </UI.Scrollbar>
      ))}
      <UI.Corner />
    </UI.Root>
  )
}
