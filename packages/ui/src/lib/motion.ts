import { Children, cloneElement, isValidElement, type ReactNode } from 'react'
import type { CSSProperties } from 'react'

export const motionPresets = [
  'fade',
  'zoom',
  'slide-up',
  'slide-down',
  'slide-left',
  'slide-right',
  'overshoot',
  'bounce',
] as const
export type MotionPreset = (typeof motionPresets)[number]
export interface MotionProps {
  /** true uses fade. Leave unset to keep full control of animation and transition. */
  motion?: boolean | MotionPreset
  exitMotion?: MotionPreset
  motionDuration?: number
  /** Keep mounted while playing the exit animation. */
  motionVisible?: boolean
}

export function durationMs(value = 260) {
  return Number.isFinite(value) ? Math.max(0, value) : 260
}

function effect(name: MotionPreset) {
  switch (name) {
    case 'slide-up':
      return 'translateY(16px)'
    case 'slide-down':
      return 'translateY(-16px)'
    case 'slide-left':
      return 'translateX(20px)'
    case 'slide-right':
      return 'translateX(-20px)'
    case 'zoom':
      return 'scale(.9)'
    case 'overshoot':
      return 'scale(.78)'
    default:
      return 'none'
  }
}

// Distribute over Radix single/multiple discriminated unions.
export function motionProps<T extends MotionProps & { style?: CSSProperties }>(
  props: T,
  presence?: boolean,
): T extends unknown ? Omit<T, keyof MotionProps> : never
export function motionProps<T extends MotionProps & { style?: CSSProperties }>(
  props: T,
  presence = false,
) {
  const { motion, exitMotion, motionDuration, motionVisible, ...rest } = props
  const visibility = motionVisible === false ? { 'data-k-hidden': '', inert: true } : {}
  if (!motion) return { ...rest, ...visibility }
  const enter = motion === true ? 'fade' : motion
  const exit = exitMotion ?? enter
  const style: CSSProperties = {
    ...props.style,
    ...{
      '--k-duration': durationMs(motionDuration) + 'ms',
      '--k-in-transform': effect(enter),
      '--k-out-transform': effect(exit),
      '--k-in-name': enter === 'bounce' ? 'k-bounce-in' : 'k-enter',
      '--k-out-name': exit === 'bounce' ? 'k-bounce-out' : 'k-exit',
      '--k-in-easing': enter === 'overshoot' ? 'cubic-bezier(.22,1.7,.5,1)' : 'ease-out',
      '--k-out-easing': exit === 'overshoot' ? 'cubic-bezier(.5,0,.78,-.7)' : 'ease-in',
    },
  }
  return {
    ...rest,
    ...visibility,
    style,
    'data-k-motion': enter,
    'data-k-presence': presence ? '' : undefined,
  }
}

export interface StaggerProps {
  /** true delays each successive item by 70 ms. A number specifies milliseconds. */
  stagger?: boolean | number
}

export function listProps<
  T extends MotionProps & StaggerProps & { children?: ReactNode; style?: CSSProperties },
>(
  props: T,
  presence?: boolean,
): T extends unknown ? Omit<T, keyof MotionProps | keyof StaggerProps> : never
export function listProps<
  T extends MotionProps & StaggerProps & { children?: ReactNode; style?: CSSProperties },
>(props: T, presence = false) {
  const { children, stagger, ...rest } = props
  const root = motionProps(rest, presence)
  if (!props.motion || !stagger) return { ...root, children }
  const interval = stagger === true ? 70 : durationMs(stagger)
  let count = 0
  const items = Children.map(children, (child) => {
    if (!isValidElement<{ style?: CSSProperties; 'data-k-step'?: string }>(child)) return child
    const delay = count++ * interval
    return cloneElement(child, {
      'data-k-step': '',
      style: { ...child.props.style, ...{ '--k-step-delay': delay + 'ms' } },
    })
  })
  const total = durationMs(props.motionDuration) + Math.max(0, count - 1) * interval
  return {
    ...root,
    children: items,
    'data-k-list': '',
    style: { ...root.style, '--k-list-duration': total + 'ms' },
  }
}
