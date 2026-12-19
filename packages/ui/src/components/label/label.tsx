import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type LabelProps = MotionProps & Props<'label'>
export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      {...motionProps(props)}
      className={cn(
        'komponents k-label text-sm font-medium text-foreground inline-flex items-center gap-2',
        className,
      )}
    />
  )
}
