'use client'
import { useState } from 'react'
import { IconButton } from './icon-button'
import type { IconButtonProps } from './icon-button'
export function IconButtonExample({
  favorite = false,
  ...options
}: Omit<IconButtonProps, 'aria-label'> & { favorite?: boolean } = {}) {
  const [open, setOpen] = useState(favorite)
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
