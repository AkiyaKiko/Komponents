'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Tooltip as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { buttonPart, type ButtonPartProps } from '../button/button.js'
import { cn } from '../../lib/cn.js'
export const Tooltip = UI.Root
export type TooltipProps = Props<typeof UI.Root>
export const TooltipProvider = UI.Provider
export type TooltipProviderProps = Props<typeof UI.Provider>
export type TooltipTriggerProps = ButtonPartProps
export const TooltipTrigger = buttonPart(UI.Trigger)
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
          'komponents k-scroll z-50 box-border max-w-[calc(100vw-2rem)] rounded-lg font-sans shadow-md text-sm px-3 py-2 bg-primary text-primary-foreground',
          className,
        )}
      >
        {props.asChild ? (
          children
        ) : (
          <>
            {children}
            {arrow && (
              <UI.Arrow
                aria-hidden
                width={14}
                height={7}
                className="k-popup-arrow k-popup-primary"
              />
            )}
          </>
        )}
      </UI.Content>
    </UI.Portal>
  )
}
