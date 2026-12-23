import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type SeparatorProps = MotionProps &
  Props<'hr'> & { label?: string; orientation?: 'horizontal' | 'vertical' }
export function Separator({
  label,
  orientation = 'horizontal',
  className,
  ...props
}: SeparatorProps) {
  if (label) {
    const { motion, exitMotion, motionVisible, motionDuration, style, ...line } = props
    return (
      <div
        className={cn(
          'komponents flex items-center gap-2 text-muted-foreground',
          orientation === 'vertical' ? 'flex-col h-full' : 'w-full',
          className,
        )}
        {...motionProps({ motion, exitMotion, motionVisible, motionDuration, style })}
      >
        <hr
          {...line}
          aria-label={label}
          aria-orientation={orientation}
          className={cn(
            'komponents m-0 border-0 bg-border flex-1',
            orientation === 'vertical' ? 'w-px' : 'h-px',
          )}
        />
        {label}
        <span
          className={cn(
            'komponents bg-border flex-1',
            orientation === 'vertical' ? 'w-px' : 'h-px',
          )}
        />
      </div>
    )
  }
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
