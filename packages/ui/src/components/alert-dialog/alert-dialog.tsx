'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { AlertDialog as UI } from 'radix-ui'

import {
  motionProps,
  layoutClasses,
  type LayoutProps,
  dialogPosition,
  type DialogPosition,
  type MotionProps,
} from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export const AlertDialog = UI.Root
export type AlertDialogProps = Props<typeof UI.Root>
export type AlertDialogTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function AlertDialogTrigger({ className, ...props }: AlertDialogTriggerProps) {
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
export type AlertDialogTitleProps = MotionProps & Props<typeof UI.Title>
export function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <UI.Title
      {...motionProps(props)}
      className={cn('komponents m-0 text-lg font-semibold', className)}
    />
  )
}
export type AlertDialogDescriptionProps = MotionProps & Props<typeof UI.Description>
export function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <UI.Description
      {...motionProps(props)}
      className={cn('komponents m-0 text-muted-foreground text-sm', className)}
    />
  )
}
export type AlertDialogCancelProps = MotionProps & Props<typeof UI.Cancel>
export function AlertDialogCancel({ className, ...props }: AlertDialogCancelProps) {
  if (props.asChild) return <UI.Cancel {...motionProps(props)} className={className} />
  return (
    <UI.Cancel
      {...motionProps(props)}
      className={cn(
        'komponents box-border rounded-md bg-card border border-solid border-field-border text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed h-10 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium cursor-pointer hover:bg-muted',
        className,
      )}
    />
  )
}
export type AlertDialogActionProps = MotionProps & Props<typeof UI.Action>
export function AlertDialogAction({ className, ...props }: AlertDialogActionProps) {
  if (props.asChild) return <UI.Action {...motionProps(props)} className={className} />
  return (
    <UI.Action
      {...motionProps(props)}
      className={cn(
        'komponents box-border rounded-md bg-card border border-solid border-field-border text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed h-10 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium cursor-pointer hover:bg-muted bg-destructive text-destructive-foreground hover:bg-destructive-hover',
        className,
      )}
    />
  )
}
export type AlertDialogContentProps = MotionProps &
  Props<typeof UI.Content> & { position?: DialogPosition }
export function AlertDialogContent({
  position = 'center',
  className,
  ...props
}: AlertDialogContentProps) {
  return (
    <UI.Portal>
      <UI.Overlay
        {...motionProps({ motion: !!props.motion, motionDuration: props.motionDuration }, true)}
        className="komponents fixed inset-0 z-50 bg-black/40"
      />
      <UI.Content
        {...motionProps(props, true)}
        className={cn(
          'komponents k-scroll z-50 box-border max-w-[calc(100vw-2rem)] rounded-lg border border-solid border-border bg-card text-foreground font-sans shadow-md fixed grid gap-4 p-6 overflow-y-auto w-96 max-h-[85vh]',
          dialogPosition(position),
          className,
        )}
      />
    </UI.Portal>
  )
}

export type AlertDialogHeaderProps = MotionProps & LayoutProps & Props<'div'>
export function AlertDialogHeader({
  direction = 'vertical',
  align = 'stretch',
  justify = 'start',
  gap = 'sm',
  textAlign,
  className,
  ...props
}: AlertDialogHeaderProps) {
  return (
    <div
      {...motionProps(props)}
      className={cn(
        'komponents min-w-0',
        layoutClasses({ direction, align, justify, gap, textAlign }),
        className,
      )}
    />
  )
}

export type AlertDialogFooterProps = MotionProps & LayoutProps & Props<'div'>
export function AlertDialogFooter({
  direction = 'horizontal',
  align = 'center',
  justify = 'end',
  gap = 'sm',
  textAlign,
  className,
  ...props
}: AlertDialogFooterProps) {
  return (
    <div
      {...motionProps(props)}
      className={cn(
        'komponents min-w-0 flex-wrap',
        layoutClasses({ direction, align, justify, gap, textAlign }),
        className,
      )}
    />
  )
}
