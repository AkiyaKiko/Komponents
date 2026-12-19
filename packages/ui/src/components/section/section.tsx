import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type LayoutProps, layoutClasses, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type SectionProps = LayoutProps & MotionProps & Props<'section'>
export function Section({
  className,
  direction,
  align,
  justify,
  gap,
  textAlign,
  ...props
}: SectionProps) {
  return (
    <section
      {...motionProps(props)}
      className={cn(
        'komponents w-full py-8 text-foreground',
        layoutClasses({ direction, align, justify, gap, textAlign }),
        className,
      )}
    />
  )
}
