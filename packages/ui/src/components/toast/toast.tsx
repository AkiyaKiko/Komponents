'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Toast as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export const ToastProvider = UI.Provider
export type ToastProviderProps = Props<typeof UI.Provider>
export type ToastProps = MotionProps &
  Props<typeof UI.Root> & {
    /** Visible time in milliseconds. Defaults to the provider duration (5000 ms). */ duration?: number
  }
export function Toast({ className, ...props }: ToastProps) {
  return (
    <UI.Root
      {...motionProps(props, true)}
      className={cn(
        'komponents k-scroll z-50 box-border max-w-[calc(100vw-2rem)] rounded-lg border border-solid border-border bg-card text-foreground font-sans shadow-md grid gap-2 p-4',
        className,
      )}
    />
  )
}
export type ToastViewportProps = MotionProps & Props<typeof UI.Viewport>
export function ToastViewport({ className, ...props }: ToastViewportProps) {
  return (
    <UI.Viewport
      {...motionProps(props)}
      className={cn(
        'komponents fixed bottom-0 right-0 z-50 m-0 p-4 grid gap-2 w-80 max-w-full list-none box-border',
        className,
      )}
    />
  )
}
export type ToastTitleProps = MotionProps & Props<typeof UI.Title>
export function ToastTitle({ className, ...props }: ToastTitleProps) {
  return <UI.Title {...motionProps(props)} className={cn('komponents font-semibold', className)} />
}
export type ToastDescriptionProps = MotionProps & Props<typeof UI.Description>
export function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  return (
    <UI.Description
      {...motionProps(props)}
      className={cn('komponents text-muted-foreground text-sm', className)}
    />
  )
}
export type ToastCloseProps = MotionProps & Props<typeof UI.Close>
export function ToastClose({ className, ...props }: ToastCloseProps) {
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
