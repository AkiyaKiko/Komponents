import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type TextareaProps = MotionProps & Props<'textarea'>
export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      {...motionProps(props)}
      className={cn(
        'komponents k-scroll box-border bg-card rounded-md border border-solid border-field-border px-3 text-base text-foreground font-sans aria-invalid:border-destructive focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed w-full min-h-24 resize-y py-2 placeholder:text-muted-foreground',
        className,
      )}
    />
  )
}
