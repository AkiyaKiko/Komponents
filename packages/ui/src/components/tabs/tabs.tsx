'use client'
import {
  createContext,
  useContext,
  useState,
  useRef,
  useLayoutEffect,
  type ComponentPropsWithRef as Props,
} from 'react'
import { Tabs as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

interface TabState {
  active: string
  previous?: string
  animation: MotionProps
  stable: boolean
}
const TabContext = createContext<TabState | null>(null)
export type TabsProps = MotionProps &
  Props<typeof UI.Root> & {
    /** Reserve space for the largest panel. Disable for lazy content or independent forms. */
    stableSize?: boolean
  }
export function Tabs({
  className,
  stableSize = true,
  value,
  defaultValue = '',
  onValueChange,
  ...props
}: TabsProps) {
  const [local, setLocal] = useState(defaultValue)
  const active = value ?? local
  const { motion, exitMotion, motionDuration } = props
  // A change in animation settings must never replay a previous panel's exit.
  const [change, setChange] = useState<{ current: string; previous?: string } & MotionProps>({
    current: active,
    motion,
    exitMotion,
    motionDuration,
  })
  if (
    change.current !== active ||
    change.motion !== motion ||
    change.exitMotion !== exitMotion ||
    !Object.is(change.motionDuration, motionDuration)
  ) {
    setChange({
      current: active,
      previous: change.current === active ? undefined : change.current || undefined,
      motion,
      exitMotion,
      motionDuration,
    })
  }
  return (
    <TabContext.Provider
      value={{
        active,
        previous: change.previous,
        animation: { motion, exitMotion, motionDuration },
        stable: stableSize,
      }}
    >
      <UI.Root
        value={active}
        onValueChange={(next) => {
          if (value === undefined) setLocal(next)
          onValueChange?.(next)
        }}
        {...motionProps(props)}
        className={cn('komponents k-tabs grid gap-3 max-w-full min-w-0', className)}
      />
    </TabContext.Provider>
  )
}

export type TabsListProps = MotionProps & Props<typeof UI.List>
export function TabsList({ className, ref, ...props }: TabsListProps) {
  const state = useContext(TabContext)
  const node = useRef<HTMLDivElement | null>(null)
  const animated = !!(props.motion ?? state?.animation.motion)
  useLayoutEffect(() => {
    const list = node.current
    if (!list) return
    if (!animated) {
      delete list.dataset.indicator
      return
    }
    const tabs = list.querySelectorAll<HTMLElement>('[role=tab]')
    const measure = () => {
      const tab = list.querySelector<HTMLElement>('[role=tab][data-state=active]')
      if (!tab) {
        delete list.dataset.indicator
        return
      }
      list.style.setProperty('--k-tab-x', tab.offsetLeft + 'px')
      list.style.setProperty('--k-tab-y', tab.offsetTop + 'px')
      list.style.setProperty('--k-tab-width', tab.offsetWidth + 'px')
      list.style.setProperty('--k-tab-height', tab.offsetHeight + 'px')
      list.dataset.indicator = ''
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    tabs.forEach((tab) => observer.observe(tab))
    return () => observer.disconnect()
  }, [state?.active, animated, props.children])
  return (
    <UI.List
      {...motionProps(props)}
      ref={(element) => {
        node.current = element
        if (typeof ref === 'function') return ref(element)
        if (ref) ref.current = element
      }}
      className={cn(
        'komponents k-tabs-list relative inline-flex w-fit max-w-full justify-self-start bg-muted rounded-md p-1 gap-1',
        className,
      )}
    />
  )
}
export type TabsTriggerProps = MotionProps & Props<typeof UI.Trigger>
export function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  return (
    <UI.Trigger
      {...motionProps(props)}
      className={cn(
        'komponents relative bg-transparent border-0 cursor-pointer px-4 py-2 rounded-sm text-sm font-medium text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        className,
      )}
    />
  )
}
export type TabsContentProps = MotionProps & Props<typeof UI.Content>
export function TabsContent({ className, ...props }: TabsContentProps) {
  const state = useContext(TabContext)
  const active = !state || state.active === props.value
  const leaving = state?.previous === props.value
  const animation = { ...state?.animation, ...props }
  return (
    <UI.Content
      forceMount={state?.stable ? true : undefined}
      aria-hidden={!active || undefined}
      inert={!active || undefined}
      data-k-switching={state?.previous !== undefined ? '' : undefined}
      {...motionProps({ ...animation, motion: (active || leaving) && animation.motion }, true)}
      className={cn(
        'komponents k-tabs-panel min-w-0 p-2 text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        className,
      )}
    />
  )
}
