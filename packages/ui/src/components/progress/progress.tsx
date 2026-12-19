import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type ProgressProps = MotionProps &
  Omit<Props<'div'>, 'children'> & { value: number; max?: number }
export function Progress({ value, max = 100, className, ...props }: ProgressProps) {
  const total = max > 0 ? max : 100
  const current = Math.max(0, Math.min(total, value))
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={current}
      {...motionProps(props)}
      className={cn('komponents w-full h-2 overflow-hidden bg-secondary rounded-md', className)}
    >
      <div
        className="komponents h-full bg-primary"
        data-k-fill=""
        style={{ width: (current / total) * 100 + '%' }}
      />
    </div>
  )
}
