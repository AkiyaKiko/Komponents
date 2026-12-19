'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Collapsible as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type CollapsibleProps = MotionProps & Props<typeof UI.Root>
export function Collapsible({ className, ...props }: CollapsibleProps) {
  return <UI.Root {...motionProps(props)} className={cn('komponents grid gap-2', className)} />
}
export type CollapsibleTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function CollapsibleTrigger({ className, ...props }: CollapsibleTriggerProps) {
  if (props.asChild) return <UI.Trigger {...motionProps(props)} className={className} />
  return (
    <UI.Trigger
      {...motionProps(props)}
      className={cn(
        'komponents box-border rounded-md bg-card border border-solid border-field-border text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed h-10 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium cursor-pointer hover:bg-muted',
        className,
      )}
    />
  )
}
export type CollapsibleContentProps = MotionProps & Props<typeof UI.Content>
export function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
  return (
    <UI.Content
      {...motionProps(props, true)}
      className={cn('komponents k-fold overflow-hidden p-3 bg-muted rounded-md text-sm', className)}
    />
  )
}
