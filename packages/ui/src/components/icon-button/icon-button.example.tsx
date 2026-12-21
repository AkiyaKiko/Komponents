'use client'
import { useState } from 'react'
import { IconButton } from './icon-button'
import type { IconButtonProps } from './icon-button'
export function IconButtonExample({
  label = 'Favorite',
  favorite = false,
  ...options
}: Omit<IconButtonProps, 'aria-label'> & { label?: string; favorite?: boolean } = {}) {
  const [open, setOpen] = useState(favorite)
  return (
    <IconButton {...options} aria-label={label} aria-pressed={open} onClick={() => setOpen(!open)}>
      {open ? '★' : '☆'}
    </IconButton>
  )
}
