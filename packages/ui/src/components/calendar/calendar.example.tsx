'use client'
import { useState } from 'react'
import { Calendar } from './calendar'
import type { MotionProps } from '../../lib/motion'

export function CalendarExample({
  controlled = false,
  initial = '2026-06-12',
  min = '2026-01-01',
  max = '2026-12-31',
  monday = true,
  ...options
}: MotionProps & {
  controlled?: boolean
  initial?: string
  min?: string
  max?: string
  monday?: boolean
} = {}) {
  const [value, set] = useState(initial)
  return (
    <div>
      <Calendar
        {...options}
        key={initial}
        value={controlled ? value : undefined}
        onValueChange={set}
        defaultValue={initial}

        min={min}
        max={max}
        monday={monday}
      />
      {controlled && <output>{value}</output>}
    </div>
  )
}
