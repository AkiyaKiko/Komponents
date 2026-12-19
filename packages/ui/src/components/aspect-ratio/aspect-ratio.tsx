import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type AspectRatioProps = MotionProps & Props<'div'> & { ratio?: number }
export function AspectRatio({ className, ratio = 1, style, ...props }: AspectRatioProps) {
  return (
    <div
      {...motionProps({ ...props, style: { aspectRatio: ratio, ...style } })}
      className={cn(
        'komponents w-full overflow-hidden rounded-md bg-accent text-accent-foreground',
        className,
      )}
    />
  )
}
