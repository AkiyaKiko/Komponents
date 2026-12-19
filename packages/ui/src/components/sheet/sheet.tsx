'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Dialog as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export const Sheet = UI.Root
export type SheetProps = Props<typeof UI.Root>
export type SheetTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function SheetTrigger({ className, ...props }: SheetTriggerProps) {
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
export type SheetTitleProps = MotionProps & Props<typeof UI.Title>
export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <UI.Title
      {...motionProps(props)}
      className={cn('komponents m-0 text-lg font-semibold', className)}
    />
  )
}
export type SheetDescriptionProps = MotionProps & Props<typeof UI.Description>
export function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return (
    <UI.Description
      {...motionProps(props)}
      className={cn('komponents m-0 text-muted-foreground text-sm', className)}
    />
  )
}
export type SheetCloseProps = MotionProps & Props<typeof UI.Close>
export function SheetClose({ className, ...props }: SheetCloseProps) {
  if (props.asChild) return <UI.Close {...motionProps(props)} className={className} />
  return (
    <UI.Close
      {...motionProps(props)}
      className={cn(
        'komponents box-border rounded-md bg-card border border-solid border-field-border text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed h-10 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium cursor-pointer hover:bg-muted',
        className,
      )}
    />
  )
}
export type SheetContentProps = MotionProps & Props<typeof UI.Content>
export function SheetContent({ className, ...props }: SheetContentProps) {
  return (
    <UI.Portal>
      <UI.Overlay className="komponents fixed inset-0 z-50 bg-black/40" />
      <UI.Content
        {...motionProps(props, true)}
        className={cn(
          'komponents k-scroll z-50 box-border max-w-[calc(100vw-2rem)] rounded-lg border border-solid border-border bg-card text-foreground font-sans shadow-md fixed grid gap-4 p-6 overflow-y-auto right-0 inset-y-0 w-96 content-start rounded-none',
          className,
        )}
      />
    </UI.Portal>
  )
}
