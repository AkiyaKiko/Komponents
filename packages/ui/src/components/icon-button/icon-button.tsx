'use client'
import type { ComponentPropsWithRef as Props } from 'react'

import {
  motionProps,
  buttonEffects,
  type ButtonEffects,
  type MotionProps,
} from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type IconButtonProps = ButtonEffects &
  MotionProps &
  Props<'button'> & { 'aria-label': string }
export function IconButton({
  className,
  type = 'button',
  children,
  hoverEffect,
  clickEffect,
  onClick,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      {...motionProps(props)}
      {...buttonEffects({
        hoverEffect,
        clickEffect,
        onClick,
        motion: props.motion,
        motionDuration: props.motionDuration,
      })}
      className={cn(
        'komponents box-border rounded-md bg-card border border-solid border-field-border text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed h-10 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium cursor-pointer hover:bg-muted size-10 p-0 aria-pressed:bg-accent aria-pressed:text-accent-foreground',
        clickEffect === 'ripple' && 'relative',
        className,
      )}
    >
      {children}
      {clickEffect === 'ripple' && props.motion !== false && <span aria-hidden data-k-wave="" />}
    </button>
  )
}
