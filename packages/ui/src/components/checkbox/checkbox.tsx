'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Checkbox as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type CheckboxProps = MotionProps & Props<typeof UI.Root>
export function Checkbox({ className, children, ...props }: CheckboxProps) {
  return (
    <UI.Root
      {...motionProps(props)}
      className={cn(
        'komponents box-border rounded-md bg-card border border-solid border-field-border text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed size-5 p-0 inline-grid place-items-center align-middle cursor-pointer data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
        className,
      )}
    >
      <UI.Indicator>
        {children ?? <span aria-hidden className="komponents k-check-symbol" />}
      </UI.Indicator>
    </UI.Root>
  )
}
