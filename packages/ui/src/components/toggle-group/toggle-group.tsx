'use client'
import {
  Children,
  isValidElement,
  useState,
  useRef,
  useLayoutEffect,
  type ComponentPropsWithRef as Props,
} from 'react'
import { ToggleGroup as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type ToggleGroupProps = MotionProps & Props<typeof UI.Root> & { allowEmpty?: boolean }
export function ToggleGroup({ className, allowEmpty, ...props }: ToggleGroupProps) {
  const [local, setLocal] = useState<string | string[] | undefined>(props.defaultValue)
  const root = useRef<HTMLDivElement | null>(null)
  const previous = useRef<{ left: number; top: number } | null>(null)
  const emptyAllowed = allowEmpty ?? false
  const first = Children.toArray(props.children).find(
    (child) =>
      isValidElement<{ disabled?: boolean; value?: string }>(child) &&
      !child.props.disabled &&
      child.props.value,
  )
  const fallback = isValidElement<{ value: string }>(first) ? first.props.value : ''
  const value = props.value ?? local
  const empty = !value?.length
  const selected = empty && !emptyAllowed ? fallback : value
  useLayoutEffect(() => {
    const active = root.current?.querySelector<HTMLElement>('[data-state=on]')
    const from = previous.current
    previous.current = active ? { left: active.offsetLeft, top: active.offsetTop } : null
    if (
      !active ||
      !from ||
      props.type !== 'single' ||
      props.motion === false ||
      !active.animate ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const dx = from.left - active.offsetLeft,
      dy = from.top - active.offsetTop
    if (dx || dy)
      active.animate(
        [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(0,0)' }],
        {
          pseudoElement: '::before',
          duration: props.motionDuration ?? 200,
          easing: 'cubic-bezier(.2,.8,.25,1)',
        },
      )
  }, [selected, props.type, props.motion, props.motionDuration])
  const shared = {
    className: cn(
      'komponents k-toggle-group data-[orientation=vertical]:flex-col relative inline-flex gap-1 rounded-md bg-muted p-1',
      className,
    ),
    ref: (node: HTMLDivElement | null) => {
      root.current = node
      if (typeof props.ref === 'function') return props.ref(node)
      if (props.ref) props.ref.current = node
    },
  }
  if (props.type === 'multiple') {
    return (
      <UI.Root
        {...motionProps(props)}
        {...shared}
        value={typeof selected === 'string' ? [selected] : (selected ?? [])}
        onValueChange={(next: string[]) => {
          if (!emptyAllowed && !next.length) return
          setLocal(next)
          props.onValueChange?.(next)
        }}
      />
    )
  }
  return (
    <UI.Root
      {...motionProps(props)}
      {...shared}
      value={typeof selected === 'string' ? selected : ''}
      onValueChange={(next: string) => {
        if (!emptyAllowed && !next) return
        setLocal(next)
        props.onValueChange?.(next)
      }}
    />
  )
}
export type ToggleGroupItemProps = MotionProps & Props<typeof UI.Item>
export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
  return (
    <UI.Item
      {...motionProps(props)}
      className={cn(
        'komponents k-toggle-item relative rounded-sm cursor-pointer text-sm font-medium border-0 px-3 py-2 bg-transparent text-muted-foreground data-[state=on]:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        className,
      )}
    />
  )
}
