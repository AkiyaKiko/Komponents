'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Popover as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { buttonPart, type ButtonPartProps } from '../button/button.js'
import { cn } from '../../lib/cn.js'
export const Popover = UI.Root
export type PopoverProps = Props<typeof UI.Root>
export type PopoverTriggerProps = ButtonPartProps
export const PopoverTrigger = buttonPart(UI.Trigger)
export type PopoverContentProps = MotionProps & Props<typeof UI.Content> & { arrow?: boolean }
export function PopoverContent({
  arrow = true,
  className,
  children,
  ...props
}: PopoverContentProps) {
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
