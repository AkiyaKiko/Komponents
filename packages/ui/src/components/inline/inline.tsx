import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type InlineProps = MotionProps & Props<'div'>
export function Inline({ className, ...props }: InlineProps) {
  return (
    <div
      {...motionProps(props)}
      className={cn('komponents flex flex-wrap items-center gap-3', className)}
    />
  )
}
