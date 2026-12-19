'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { ToggleGroup as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type ToggleGroupProps = MotionProps & Props<typeof UI.Root>
export function ToggleGroup({ className, ...props }: ToggleGroupProps) {
  return (
    <UI.Root
      {...motionProps(props)}
      className={cn('komponents inline-flex gap-1 rounded-md bg-muted p-1', className)}
    />
  )
}
export type ToggleGroupItemProps = MotionProps & Props<typeof UI.Item>
export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
  return (
    <UI.Item
      {...motionProps(props)}
      className={cn(
        'komponents rounded-sm cursor-pointer border-0 px-3 py-2 bg-transparent text-muted-foreground data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        className,
      )}
    />
  )
}
