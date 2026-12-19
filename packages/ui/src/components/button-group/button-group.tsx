import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type ButtonGroupProps = MotionProps & Props<'div'>
export function ButtonGroup({ className, ...props }: ButtonGroupProps) {
  return (
    <div
      role="group"
      {...motionProps(props)}
      className={cn(
        'komponents k-button-group inline-flex items-center rounded-md bg-card border border-solid border-border p-1 gap-1',
        className,
      )}
    />
  )
}
