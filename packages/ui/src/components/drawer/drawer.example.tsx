'use client'
import { Drawer } from './drawer'
import type { MotionProps } from '../../lib/motion'
import { useState } from 'react'
export function DrawerExample({
  side = 'bottom',
  swipe = true,
  title = 'Filters',
  trigger = 'Open drawer',
  content = 'Choose filters for your workspace.',
  ...options
}: MotionProps & {
  side?: 'bottom' | 'left' | 'right' | 'top'
  swipe?: boolean
  title?: string
  trigger?: string
  content?: string
} = {}) {
  const [open, set] = useState(false)
  return (
    <Drawer
      {...options}
      open={open}
      onOpenChange={set}
      title={title}
      trigger={trigger}
      swipe={swipe}
      side={side === 'left' || side === 'top' || side === 'right' ? side : 'bottom'}
    >
      {content}
    </Drawer>
  )
}
