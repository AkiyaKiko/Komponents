'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Dialog as UI } from 'radix-ui'

import { motionProps, layoutClasses, type LayoutProps, type MotionProps } from '../../lib/motion.js'
import { buttonPart, type ButtonPartProps } from '../button/button.js'
import { cn } from '../../lib/cn.js'
export const Sheet = UI.Root
export type SheetProps = Props<typeof UI.Root>
export type SheetTriggerProps = ButtonPartProps
export const SheetTrigger = buttonPart(UI.Trigger)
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
export type SheetCloseProps = ButtonPartProps
export const SheetClose = buttonPart(UI.Close)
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
