'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Dialog as UI } from 'radix-ui'

import { motionProps, layoutClasses, type LayoutProps, type MotionProps } from '../../lib/motion.js'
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
export type SheetContentProps = MotionProps &
  Props<typeof UI.Content> & { side?: 'top' | 'right' | 'bottom' | 'left' }
export function SheetContent({ side = 'right', className, ...props }: SheetContentProps) {
  return (
    <UI.Portal>
      <UI.Overlay
        {...motionProps({ motion: !!props.motion, motionDuration: props.motionDuration }, true)}
        className="komponents fixed inset-0 z-50 bg-black/40"
      />
      <UI.Content
        {...motionProps(props, true)}
        className={cn(
          'komponents k-scroll z-50 box-border max-w-[calc(100vw-2rem)] rounded-lg border border-solid border-border bg-card text-foreground font-sans shadow-md fixed grid gap-4 p-6 overflow-y-auto content-start rounded-none',
          {
            left: 'inset-y-0 left-0 w-96',
            right: 'inset-y-0 right-0 w-96',
            top: 'inset-x-0 top-0 max-w-full max-h-[85vh]',
            bottom: 'inset-x-0 bottom-0 max-w-full max-h-[85vh]',
          }[side],
          className,
        )}
      />
    </UI.Portal>
  )
}

export type SheetHeaderProps = MotionProps & LayoutProps & Props<'div'>
export function SheetHeader({
  direction = 'vertical',
  align = 'stretch',
  justify = 'start',
  gap = 'sm',
  textAlign,
  className,
  ...props
}: SheetHeaderProps) {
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

export type SheetFooterProps = MotionProps & LayoutProps & Props<'div'>
export function SheetFooter({
  direction = 'horizontal',
  align = 'center',
  justify = 'end',
  gap = 'sm',
  textAlign,
  className,
  ...props
}: SheetFooterProps) {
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
