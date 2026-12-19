import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type SectionProps = MotionProps & Props<'section'>
export function Section({ className, ...props }: SectionProps) {
  return (
    <section
      {...motionProps(props)}
      className={cn('komponents w-full py-8 text-foreground', className)}
    />
  )
}
