'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Dialog as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export const Dialog = UI.Root
export type DialogProps = Props<typeof UI.Root>
export type DialogTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function DialogTrigger({ className, ...props }: DialogTriggerProps) {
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
export type DialogTitleProps = MotionProps & Props<typeof UI.Title>
export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <UI.Title
      {...motionProps(props)}
      className={cn('komponents m-0 text-lg font-semibold', className)}
    />
  )
}
export type DialogDescriptionProps = MotionProps & Props<typeof UI.Description>
export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <UI.Description
      {...motionProps(props)}
      className={cn('komponents m-0 text-muted-foreground text-sm', className)}
    />
  )
}
export type DialogCloseProps = MotionProps & Props<typeof UI.Close>
export function DialogClose({ className, ...props }: DialogCloseProps) {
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
export type DialogContentProps = MotionProps & Props<typeof UI.Content>
export function DialogContent({ className, ...props }: DialogContentProps) {
  return (
    <UI.Portal>
      <UI.Overlay className="komponents fixed inset-0 z-50 bg-black/40" />
      <UI.Content
        {...motionProps(props, true)}
        className={cn(
          'komponents k-scroll z-50 box-border max-w-[calc(100vw-2rem)] rounded-lg border border-solid border-border bg-card text-foreground font-sans shadow-md fixed grid gap-4 p-6 overflow-y-auto top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 max-h-[85vh]',
          className,
        )}
      />
    </UI.Portal>
  )
}
