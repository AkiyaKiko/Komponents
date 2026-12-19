'use client'
import { createContext, useContext, type ComponentPropsWithRef as Props } from 'react'
import { Accordion as UI } from 'radix-ui'

import { motionProps, listProps, type StaggerProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
const AccordionMotion = createContext<MotionProps>({})
export type AccordionProps = StaggerProps & MotionProps & Props<typeof UI.Root>
export function Accordion({ className, ...props }: AccordionProps) {
  const { motion, exitMotion, motionDuration } = props
  return (
    <AccordionMotion.Provider value={{ motion, exitMotion, motionDuration }}>
      <UI.Root
        {...listProps(props)}
        className={cn('komponents k-accordion w-full text-foreground', className)}
      />
    </AccordionMotion.Provider>
  )
}
export type AccordionItemProps = MotionProps & Props<typeof UI.Item>
export function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <UI.Item
      {...motionProps(props)}
      className={cn('komponents border-0 border-b border-solid border-border', className)}
    />
  )
}
export type AccordionTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function AccordionTrigger({ className, children, ...props }: AccordionTriggerProps) {
  return (
    <UI.Header className="komponents m-0">
      <UI.Trigger
        {...motionProps(props)}
        className={cn(
          'komponents group bg-transparent border-0 cursor-pointer flex justify-between items-center w-full text-left text-base font-medium py-4 text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
          className,
        )}
      >
        {children}
        <span
          aria-hidden
          className="komponents k-accordion-caret group-data-[state=open]:rotate-180"
        >
          ⌄
        </span>
      </UI.Trigger>
    </UI.Header>
  )
}
export type AccordionContentProps = MotionProps & Props<typeof UI.Content>
export function AccordionContent({ className, ...props }: AccordionContentProps) {
  const inherited = useContext(AccordionMotion)
  return (
    <UI.Content
      {...motionProps({ ...inherited, ...props }, true)}
      className={cn(
        'komponents k-fold overflow-hidden pb-4 text-muted-foreground text-sm',
        className,
      )}
    />
  )
}
