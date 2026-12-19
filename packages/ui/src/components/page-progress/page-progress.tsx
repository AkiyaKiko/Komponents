'use client'
import { useEffect, useState, type ComponentPropsWithRef } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn.js'
import { motionProps, type MotionProps } from '../../lib/motion.js'

export type PageProgressProps = Omit<MotionProps, 'motionVisible'> &
  Omit<ComponentPropsWithRef<'div'>, 'children'> & {
    /** Keep mounted in the app shell. Set to false when the route finishes. */
    active: boolean
    /** Omit to estimate progress, or supply a percentage. */
    value?: number
    color?: string
    height?: number
    delay?: number
    trickleInterval?: number
    finishDuration?: number
    glow?: boolean
  }
export function PageProgress({
  active,
  value,
  color,
  height = 3,
  delay = 120,
  trickleInterval = 240,
  finishDuration = 300,
  glow = true,
  className,
  style,
  ...props
}: PageProgressProps) {
  const [phase, setPhase] = useState<'idle' | 'loading' | 'finishing'>('idle')
  const [estimate, setEstimate] = useState(8)
  const duration = props.motion === false ? 0 : Math.max(0, finishDuration)
  useEffect(() => {
    if (active) {
      if (phase === 'loading') return
      const start = () => {
        setEstimate(8)
        setPhase('loading')
      }
      if (phase === 'finishing' || delay <= 0) {
        start()
        return
      }
      const timer = setTimeout(start, delay)
      return () => clearTimeout(timer)
    }
    if (phase === 'loading') {
      setPhase('finishing')
      return
    }
    if (phase === 'finishing') {
      const timer = setTimeout(() => setPhase('idle'), duration)
      return () => clearTimeout(timer)
    }
  }, [active, delay, phase, duration])
  useEffect(() => {
    if (phase !== 'loading' || value !== undefined || trickleInterval <= 0) return
    const timer = setInterval(
      () => setEstimate((n) => Math.min(94, n + (95 - n) * 0.12)),
      Math.max(50, trickleInterval),
    )
    return () => clearInterval(timer)
  }, [phase, value, trickleInterval])
  if (phase === 'idle' || typeof document === 'undefined') return null
  const percent = phase === 'finishing' ? 100 : Math.min(100, Math.max(0, value ?? estimate))
  return createPortal(
    <div
      role="progressbar"
      aria-label="Loading page"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value === undefined ? undefined : percent}
      data-phase={phase}
      data-smooth={props.motion !== false}
      {...motionProps({
        ...props,
        style: {
          zIndex: 1100,
          height: Math.max(1, height),
          color,
          ...style,
          ...{ '--k-finish': duration + 'ms' },
        },
      })}
      className={cn(
        'komponents k-page-progress fixed pointer-events-none inset-x-0 top-0 text-primary',
        className,
      )}
    >
      <div
        style={{
          height: '100%',
          width: percent + '%',
          background: 'currentColor',
          boxShadow: glow ? '0 0 10px currentColor' : 'none',
        }}
      />
    </div>,
    document.body,
  )
}
