'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { HoverCard as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export const HoverCard = UI.Root
export type HoverCardProps = Props<typeof UI.Root>
export type HoverCardTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function HoverCardTrigger({ className, ...props }: HoverCardTriggerProps) {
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
export type HoverCardContentProps = MotionProps & Props<typeof UI.Content> & { arrow?: boolean }
export function HoverCardContent({
  arrow = true,
  className,
  children,
  ...props
}: HoverCardContentProps) {
  return (
    <UI.Portal>
      <UI.Content
        sideOffset={6}
        collisionPadding={8}
        {...motionProps(props, true)}
        className={cn(
          'komponents k-scroll z-50 box-border max-w-[calc(100vw-2rem)] rounded-lg border border-solid border-border bg-card text-foreground font-sans shadow-md text-sm w-60 p-4',
          className,
        )}
      >
        {props.asChild ? (
          children
        ) : (
          <>
            {children}
            {arrow && <UI.Arrow aria-hidden width={14} height={7} className="k-popup-arrow" />}
          </>
        )}
      </UI.Content>
    </UI.Portal>
  )
}
