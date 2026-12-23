'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useState } from 'react'
import { Calendar } from '../calendar/calendar.js'
import { Popover, PopoverTrigger, PopoverContent } from '../popover/popover.js'
export type DatePickerProps = MotionProps &
  Pick<ComponentProps<'div'>, 'className'> & {
    placeholder?: string
    min?: string
    max?: string
    monday?: boolean
    disabled?: boolean
    value?: string
    defaultValue?: string
    onValueChange?: (date: string) => void
  }
export function DatePicker({
  placeholder = 'Select date',
  disabled,
  min,
  max,
  monday,
  value,
  defaultValue = '',
  onValueChange,
  className,
  ...motion
}: DatePickerProps) {
  const [local, set] = useState(defaultValue),
    [open, show] = useState(false)
  return (
    <Popover open={open} onOpenChange={show}>
      <PopoverTrigger
        {...motionProps(motion)}
        disabled={disabled}
        className={cn('komponents gap-2', className)}
      >
        {(value ?? local) || placeholder} ▾
      </PopoverTrigger>
      <PopoverContent {...motion} aria-label={placeholder} className="w-auto p-0">
        <Calendar
          value={value ?? local}
          min={min}
          max={max}
          monday={monday}
          onValueChange={(v) => {
            set(v)
            onValueChange?.(v)
            show(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
