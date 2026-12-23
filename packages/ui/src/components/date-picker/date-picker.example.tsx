'use client'
import { useState } from 'react'
import { DatePicker } from './date-picker'
import type { MotionProps } from '../../lib/motion'

export function DatePickerExample({
  controlled = false,
  placeholder = 'Select date',
  min = '',
  max = '',
  monday = true,
  disabled = false,
  initial = '',
  ...options
}: MotionProps & {
  controlled?: boolean
  placeholder?: string
  min?: string
  max?: string
  monday?: boolean
  disabled?: boolean
  initial?: string
} = {}) {
  const [value, set] = useState(initial)
  return (
    <div>
      <DatePicker
        {...options}
        key={initial}
        value={controlled ? value : undefined}
        onValueChange={set}
        defaultValue={initial}
        min={min}
        max={max}
        disabled={disabled}
        monday={monday}
        placeholder={placeholder}
      />
      {controlled && <output>{value}</output>}
    </div>
  )
}
