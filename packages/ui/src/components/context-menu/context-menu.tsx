'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { ContextMenu as UI } from 'radix-ui'

import { motionProps, listProps, type StaggerProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export const ContextMenu = UI.Root
export type ContextMenuProps = Props<typeof UI.Root>
export type ContextMenuTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function ContextMenuTrigger({ className, ...props }: ContextMenuTriggerProps) {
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
export type ContextMenuContentProps = StaggerProps &
  MotionProps &
  Props<typeof UI.Content> & {
    arrow?: boolean
    side?: 'top' | 'right' | 'bottom' | 'left'
    align?: 'start' | 'center' | 'end'
    sideOffset?: number
  }
export function ContextMenuContent({ arrow = true, className, ...props }: ContextMenuContentProps) {
  const { children: items, ...root } = listProps(props, true)
  return (
    <UI.Portal>
      <UI.Content
        {...{ align: 'center', sideOffset: 6, collisionPadding: 8, ...root }}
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
export type ContextMenuItemProps = MotionProps & Props<typeof UI.Item>
export function ContextMenuItem({ className, ...props }: ContextMenuItemProps) {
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
export type ContextMenuSeparatorProps = MotionProps & Props<typeof UI.Separator>
export function ContextMenuSeparator({ className, ...props }: ContextMenuSeparatorProps) {
  return (
    <UI.Separator
      {...motionProps(props)}
      className={cn('komponents h-px my-1 bg-border', className)}
    />
  )
}
