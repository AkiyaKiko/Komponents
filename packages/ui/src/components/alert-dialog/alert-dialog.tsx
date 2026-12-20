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
import { buttonPart, type ButtonPartProps } from '../button/button.js'
import { cn } from '../../lib/cn.js'
export const AlertDialog = UI.Root
export type AlertDialogProps = Props<typeof UI.Root>
export type AlertDialogTriggerProps = ButtonPartProps
export const AlertDialogTrigger = buttonPart(UI.Trigger)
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
export type AlertDialogCancelProps = ButtonPartProps
export const AlertDialogCancel = buttonPart(UI.Cancel)
export type AlertDialogActionProps = ButtonPartProps
export const AlertDialogAction = buttonPart(UI.Action, 'destructive')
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
