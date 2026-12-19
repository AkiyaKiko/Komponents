'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Toggle as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type ToggleProps = MotionProps & Props<typeof UI.Root>
export function Toggle({ className, ...props }: ToggleProps) {
  return (
    <UI.Root
      {...motionProps(props)}
      className={cn(
        'komponents box-border rounded-md bg-card border border-solid border-field-border text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed h-10 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium cursor-pointer hover:bg-muted data-[state=on]:bg-accent data-[state=on]:text-accent-foreground',
        className,
      )}
    />
  )
}
