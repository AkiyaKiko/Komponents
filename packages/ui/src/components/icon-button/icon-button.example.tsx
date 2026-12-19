'use client'
import { useState } from 'react'
import { IconButton } from './icon-button'
import type { MotionProps } from '../../lib/motion'
export function IconButtonExample(options: MotionProps = {}) {
  const [open, setOpen] = useState(false)
  return (
    <IconButton
      {...options}
      aria-label="Favorite"
      aria-pressed={open}
      onClick={() => setOpen(!open)}
    >
      {open ? '★' : '☆'}
    </IconButton>
  )
}
