'use client'
import { Combobox } from './combobox'
import type { MotionProps } from '../../lib/motion'
import { useState } from 'react'
export function ComboboxExample({
  inline = false,
  emptyText = 'No results',
  multiple = true,
  grouped = true,
  asyncSearch = false,
  custom = true,
  placeholder = 'Find a city',
  disabled = false,
  delay = 200,
  initial = true,
  controlled = false,
  ...options
}: MotionProps & {
  inline?: boolean
  emptyText?: string
  multiple?: boolean
  grouped?: boolean
  asyncSearch?: boolean
  custom?: boolean
  placeholder?: string
  disabled?: boolean
  delay?: number
  initial?: boolean
  controlled?: boolean
} = {}) {
  const items = ['Paris', 'Berlin', 'Tokyo', 'Kyoto'].map((label, i) => ({
    label,
    value: label,
    group: grouped ? (i < 2 ? 'Europe' : 'Asia') : '',
  }))
  const [values, set] = useState(initial ? ['Paris'] : [])
  return (
    <div>
      <Combobox
        key={String(initial) + String(multiple)}
        {...options}
        items={items}
        inline={inline}
        emptyText={emptyText}
        multiple={multiple}
        disabled={disabled}
        delay={delay}
        placeholder={placeholder}
        defaultValue={initial ? ['Paris'] : []}
        value={controlled ? values : undefined}
        onValueChange={set}
        loadOptions={
          asyncSearch
            ? async (q) => {
                await new Promise((r) => setTimeout(r, 250))
                return items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()))
              }
            : undefined
        }
        renderOption={
          custom
            ? (item) => (
                <>
                  <strong>{item.label[0]}</strong>
                  {item.label}
                </>
              )
            : undefined
        }
      />
      {controlled && <output>{values.join(', ')}</output>}
    </div>
  )
}
