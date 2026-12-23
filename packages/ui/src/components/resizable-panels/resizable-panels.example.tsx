'use client'
import { ResizablePanels } from './resizable-panels'
import type { MotionProps } from '../../lib/motion'

export function ResizablePanelsExample({
  vertical = false,
  initialSize = 40,
  minSize = 15,
  maxSize = 80,
  collapsible = true,
  persist = false,
  first = 'Files',
  second = 'Editor',
  ...options
}: MotionProps & {
  vertical?: boolean
  initialSize?: number
  minSize?: number
  maxSize?: number
  collapsible?: boolean
  persist?: boolean
  first?: string
  second?: string
} = {}) {
  return (
    <ResizablePanels
      {...options}
      key={String(persist) + initialSize}
      vertical={vertical}
      initialSize={initialSize}
      minSize={minSize}
      maxSize={maxSize}
      collapsible={collapsible}
      storageKey={persist ? 'demo-split' : undefined}
      first={<div className="p-4">{first}</div>}
      second={<div className="p-4">{second}</div>}
    />
  )
}
