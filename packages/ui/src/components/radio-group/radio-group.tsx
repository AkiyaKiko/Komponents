'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { RadioGroup as UI } from 'radix-ui'

import { motionProps, listProps, type StaggerProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type RadioGroupProps = StaggerProps & MotionProps & Props<typeof UI.Root>
export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <UI.Root
      {...listProps(props)}
      className={cn('komponents grid gap-3 data-[orientation=horizontal]:grid-flow-col', className)}
    />
  )
}
export type RadioGroupItemProps = MotionProps & Props<typeof UI.Item>
export function RadioGroupItem({ className, ...props }: RadioGroupItemProps) {
  return (
    <UI.Item
      {...motionProps(props)}
      className={cn(
        'komponents box-border rounded-md bg-card border border-solid border-field-border text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed inline-grid p-0 place-items-center align-middle size-5 rounded-full cursor-pointer data-[state=checked]:border-primary',
        className,
      )}
    >
      <UI.Indicator className="komponents block size-2.5 rounded-full bg-primary" />
    </UI.Item>
  )
}
