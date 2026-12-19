import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type NativeSelectProps = MotionProps & Props<'select'>
export function NativeSelect({ className, ...props }: NativeSelectProps) {
  return (
    <select
      {...motionProps(props)}
      className={cn(
        'komponents k-native-select box-border bg-card rounded-md border border-solid border-field-border px-3 text-base text-foreground font-sans aria-invalid:border-destructive focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed h-11 pr-6',
        className,
      )}
    />
  )
}
