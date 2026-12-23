'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useState, useEffect, useRef } from 'react'
import { Button } from '../button/button.js'
export type CopyButtonProps = MotionProps &
  Pick<ComponentProps<'div'>, 'className'> & {
    text: string
    label?: string
    duration?: number
    disabled?: boolean
  }
export function CopyButton({
  text,
  label = 'Copy',
  duration = 1800,
  disabled,
  className,
  ...motion
}: CopyButtonProps) {
  const [feedback, set] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <Button
      {...motionProps(motion)}
      type="button"
      disabled={disabled}
      className={cn('komponents', className)}
      size="sm"
      variant="soft"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          set('Copied')
        } catch {
          set('Copy failed')
        }
        clearTimeout(timer.current)
        timer.current = setTimeout(() => set(''), duration)
      }}
    >
      <span aria-live="polite">{feedback || label}</span>
    </Button>
  )
}
