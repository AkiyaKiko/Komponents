'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Select as UI } from 'radix-ui'

import { motionProps, listProps, type StaggerProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export const Select = UI.Root
export type SelectProps = Props<typeof UI.Root>
export const SelectValue = UI.Value
export type SelectValueProps = Props<typeof UI.Value>
export type SelectTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function SelectTrigger({ className, children, ...props }: SelectTriggerProps) {
  return (
    <UI.Trigger
      {...motionProps(props)}
      className={cn(
        'komponents box-border rounded-md bg-card border border-solid border-field-border text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed h-10 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium cursor-pointer hover:bg-muted data-[state=open]:border-ring min-w-40 justify-between',
        className,
      )}
    >
      {children}
      <UI.Icon asChild>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path
            d="m4 6 4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </UI.Icon>
    </UI.Trigger>
  )
}
export type SelectContentProps = StaggerProps & MotionProps & Props<typeof UI.Content>
export function SelectContent({ className, children, ...props }: SelectContentProps) {
  const { children: items, ...root } = listProps({ ...props, children }, true)
  return (
    <UI.Portal>
      <UI.Content
        position="popper"
        sideOffset={5}
        collisionPadding={8}
        {...root}
        className={cn(
          'komponents k-scroll z-50 box-border max-w-[calc(100vw-2rem)] rounded-lg border border-solid border-border bg-card text-foreground font-sans shadow-md text-sm min-w-[var(--radix-select-trigger-width)] max-h-[min(18rem,var(--radix-select-content-available-height))] overflow-hidden p-1',
          className,
        )}
      >
        <UI.ScrollUpButton className="komponents text-center text-muted-foreground">
          ⌃
        </UI.ScrollUpButton>
        <UI.Viewport>{items}</UI.Viewport>
        <UI.ScrollDownButton className="komponents text-center text-muted-foreground">
          ⌄
        </UI.ScrollDownButton>
      </UI.Content>
    </UI.Portal>
  )
}
export type SelectItemProps = MotionProps & Props<typeof UI.Item>
export function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <UI.Item
      {...motionProps(props)}
      className={cn(
        'komponents flex items-center gap-4 outline-none rounded-md py-2 px-3 select-none data-[state=checked]:font-semibold data-[state=checked]:text-accent-foreground cursor-pointer text-sm data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:opacity-50 data-[disabled]:pointer-events-none justify-between',
        className,
      )}
    >
      <UI.ItemText>{children}</UI.ItemText>
      <UI.ItemIndicator>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path
            d="m3 8 3.5 3.5L13 5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </UI.ItemIndicator>
    </UI.Item>
  )
}
