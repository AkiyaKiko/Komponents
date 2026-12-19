'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Tooltip as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export const Tooltip = UI.Root
export type TooltipProps = Props<typeof UI.Root>
export const TooltipProvider = UI.Provider
export type TooltipProviderProps = Props<typeof UI.Provider>
export type TooltipTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function TooltipTrigger({ className, ...props }: TooltipTriggerProps) {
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
export type TooltipContentProps = MotionProps & Props<typeof UI.Content> & { arrow?: boolean }
export function TooltipContent({
  arrow = true,
  className,
  children,
  ...props
}: TooltipContentProps) {
  return (
    <UI.Portal>
      <UI.Content
        sideOffset={6}
        collisionPadding={8}
        {...motionProps(props, true)}
        className={cn(
          'komponents k-scroll z-50 box-border max-w-[calc(100vw-2rem)] rounded-lg border border-solid border-border bg-card text-foreground font-sans shadow-md text-sm px-3 py-2 bg-foreground text-background',
          className,
        )}
      >
        {props.asChild ? (
          children
        ) : (
          <>
            {children}
            {arrow && (
              <UI.Arrow aria-hidden width={14} height={7} className="k-popup-arrow k-popup-dark" />
            )}
          </>
        )}
      </UI.Content>
    </UI.Portal>
  )
}
