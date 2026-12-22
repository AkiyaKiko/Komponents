'use client'
import { useRef, useImperativeHandle } from 'react'
import type { CSSProperties, Ref, ComponentPropsWithRef as Props } from 'react'
import { ScrollArea as UI } from 'radix-ui'
import { listProps, type StaggerProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

export type ScrollAreaProps = StaggerProps &
  MotionProps &
  Props<'div'> & {
    scrollbar?: 'auto' | 'always' | 'hover' | 'scroll'
    variant?: 'plain' | 'outline' | 'filled'
    padding?: 'none' | 'sm' | 'md' | 'lg'
    orientation?: 'vertical' | 'horizontal' | 'both'
    contentClassName?: string
    height?: CSSProperties['height']
    maxHeight?: CSSProperties['maxHeight']
    viewportRef?: Ref<HTMLDivElement>
    viewportClassName?: string
  }
export function ScrollArea({
  className,
  style,
  scrollbar = 'auto',
  variant = 'outline',
  padding = variant === 'plain' ? 'none' : 'md',
  orientation = 'both',
  contentClassName,
  height,
  maxHeight,
  viewportRef,
  ref,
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
  const viewport = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => viewport.current!, [])
  useImperativeHandle(viewportRef, () => viewport.current!, [])
  const { children: items, ...root } = listProps({
    children,
    stagger,
    style: { height, maxHeight, ...style },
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
        'komponents relative overflow-hidden text-foreground',
        variant === 'outline' && 'rounded-md border border-solid border-border bg-card',
        variant === 'filled' && 'rounded-md bg-muted',
        variant !== 'plain' && height == null && maxHeight == null && 'max-h-48',
        className,
      )}
    >
      <UI.Viewport
        tabIndex={0}
        {...props}
        ref={viewport}
        data-k-axis={orientation}
        className={cn(
          'komponents box-border h-full w-full max-h-[inherit] rounded-[inherit] focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2',
          viewportClassName,
        )}
      >
        <div
          className={cn(
            'komponents box-border min-w-0',
            { none: 'p-0', sm: 'p-2', md: 'p-4', lg: 'p-6' }[padding],
            contentClassName,
          )}
        >
          {items}
        </div>
      </UI.Viewport>
      {(['vertical', 'horizontal'] as const)
        .filter((axis) => orientation === 'both' || axis === orientation)
        .map((orientation) => (
          <UI.Scrollbar key={orientation} orientation={orientation} className="k-scroll-rail">
            <UI.Thumb className="k-scroll-handle" />
          </UI.Scrollbar>
        ))}
      <UI.Corner />
    </UI.Root>
  )
}
