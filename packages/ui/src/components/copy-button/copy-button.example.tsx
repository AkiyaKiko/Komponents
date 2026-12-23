'use client'
import { CopyButton } from './copy-button'
import type { MotionProps } from '../../lib/motion'

export function CopyButtonExample({
  text = 'pnpm dev',
  label = 'Copy',
  duration = 1800,
  disabled = false,
  ...options
}: MotionProps & { text?: string; label?: string; duration?: number; disabled?: boolean } = {}) {
  return (
    <CopyButton {...options} text={text} label={label} duration={duration} disabled={disabled} />
  )
}
