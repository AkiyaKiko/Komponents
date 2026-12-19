'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Tabs as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type TabsProps = MotionProps & Props<typeof UI.Root>
export function Tabs({ className, ...props }: TabsProps) {
  return <UI.Root {...motionProps(props)} className={cn('komponents grid gap-3', className)} />
}
export type TabsListProps = MotionProps & Props<typeof UI.List>
export function TabsList({ className, ...props }: TabsListProps) {
  return (
    <UI.List
      {...motionProps(props)}
      className={cn('komponents inline-flex bg-muted rounded-md p-1 gap-1', className)}
    />
  )
}
export type TabsTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  return (
    <UI.Trigger
      {...motionProps(props)}
      className={cn(
        'komponents bg-transparent border-0 cursor-pointer px-4 py-2 rounded-sm text-sm font-medium text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        className,
      )}
    />
  )
}
export type TabsContentProps = MotionProps & Props<typeof UI.Content>
export function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <UI.Content
      {...motionProps(props, true)}
      className={cn(
        'komponents p-2 text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        className,
      )}
    />
  )
}
