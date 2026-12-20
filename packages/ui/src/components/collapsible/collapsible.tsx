'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Collapsible as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { buttonPart, type ButtonPartProps } from '../button/button.js'
import { cn } from '../../lib/cn.js'
export type CollapsibleProps = MotionProps & Props<typeof UI.Root>
export function Collapsible({ className, ...props }: CollapsibleProps) {
  return <UI.Root {...motionProps(props)} className={cn('komponents grid gap-2', className)} />
}
export type CollapsibleTriggerProps = ButtonPartProps
export const CollapsibleTrigger = buttonPart(UI.Trigger)
export type CollapsibleContentProps = MotionProps & Props<typeof UI.Content>
export function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
  return (
    <UI.Content
      {...motionProps(props, true)}
      className={cn('komponents k-fold overflow-hidden p-3 bg-muted rounded-md text-sm', className)}
    />
  )
}
