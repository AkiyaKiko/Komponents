'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { DropdownMenu as UI } from 'radix-ui'

import { motionProps, listProps, type StaggerProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export const DropdownMenu = UI.Root
export type DropdownMenuProps = Props<typeof UI.Root>
export type DropdownMenuTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function DropdownMenuTrigger({ className, ...props }: DropdownMenuTriggerProps) {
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
export type DropdownMenuContentProps = StaggerProps &
  MotionProps &
  Props<typeof UI.Content> & { arrow?: boolean }
export function DropdownMenuContent({
  arrow = true,
  className,
  ...props
}: DropdownMenuContentProps) {
  const { children: items, ...root } = listProps(props, true)
  return (
    <UI.Portal>
      <UI.Content
        sideOffset={6}
        collisionPadding={8}
        {...root}
        className={cn(
          'komponents k-scroll z-50 box-border max-w-[calc(100vw-2rem)] rounded-lg border border-solid border-border bg-card text-foreground font-sans shadow-md text-sm min-w-40 p-1',
          className,
        )}
      >
        {props.asChild ? (
          items
        ) : (
          <>
            <div className="komponents k-scroll max-h-72 overflow-y-auto">{items}</div>
            {arrow && <UI.Arrow aria-hidden width={14} height={7} className="k-popup-arrow" />}
          </>
        )}
      </UI.Content>
    </UI.Portal>
  )
}
export type DropdownMenuItemProps = MotionProps & Props<typeof UI.Item>
export function DropdownMenuItem({ className, ...props }: DropdownMenuItemProps) {
  return (
    <UI.Item
      {...motionProps(props)}
      className={cn(
        'komponents flex items-center gap-2 outline-none rounded-sm py-2 px-3 cursor-pointer text-sm data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:opacity-50 data-[disabled]:pointer-events-none',
        className,
      )}
    />
  )
}
export type DropdownMenuSeparatorProps = MotionProps & Props<typeof UI.Separator>
export function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <UI.Separator
      {...motionProps(props)}
      className={cn('komponents h-px my-1 bg-border', className)}
    />
  )
}
