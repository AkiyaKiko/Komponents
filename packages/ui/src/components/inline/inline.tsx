import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type LayoutProps, layoutClasses, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type InlineProps = LayoutProps & MotionProps & Props<'div'>
export function Inline({
  className,
  direction = 'horizontal',
  align,
  justify,
  gap,
  textAlign,
  ...props
}: InlineProps) {
  return (
    <div
      {...motionProps(props)}
      className={cn(
        'komponents flex flex-wrap items-center gap-3',
        layoutClasses({ direction, align, justify, gap, textAlign }),
        className,
      )}
    />
  )
}
