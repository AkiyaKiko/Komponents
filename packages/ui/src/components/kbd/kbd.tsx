import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type KbdProps = MotionProps & Props<'kbd'>
export function Kbd({ className, ...props }: KbdProps) {
  return (
    <kbd
      {...motionProps(props)}
      className={cn(
        'komponents inline-flex rounded-sm border border-solid border-field-border px-2 py-1 font-mono text-sm shadow-sm bg-card text-foreground',
        className,
      )}
    />
  )
}

export type KbdGroupProps = MotionProps & Props<'span'>
export function KbdGroup({ className, ...props }: KbdGroupProps) {
  return (
    <span
      {...motionProps(props)}
      className={cn('komponents inline-flex gap-2 items-center text-muted-foreground', className)}
    />
  )
}
