import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type SeparatorProps = MotionProps & Props<'hr'> & { orientation?: 'horizontal' | 'vertical' }
export function Separator({ orientation = 'horizontal', className, ...props }: SeparatorProps) {
  return (
    <hr
      aria-orientation={orientation}
      {...motionProps(props)}
      className={cn(
        'komponents m-0 border-0 bg-border',
        orientation === 'vertical' ? 'h-full w-px' : 'h-px w-full',
        className,
      )}
    />
  )
}

export function SeparatorGroup({ className, ...props }: MotionProps & Props<'div'>) {
  return (
    <div {...motionProps(props)} className={cn('komponents text-sm text-foreground', className)} />
  )
}
