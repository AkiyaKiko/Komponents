'use client'
import { Form } from './form'
import type { MotionProps } from '../../lib/motion'

export function FormExample({
  required = true,
  live = true,
  label = 'Email',
  submitLabel = 'Subscribe',
  disabled = false,
  reject = false,
  ...options
}: MotionProps & {
  required?: boolean
  live?: boolean
  label?: string
  submitLabel?: string
  disabled?: boolean
  reject?: boolean
} = {}) {
  return (
    <Form
      {...options}
      fields={[{ name: 'email', type: 'email', label, required }]}
      live={live}
      submitLabel={submitLabel}
      disabled={disabled}
      onSubmit={async () => {
        await new Promise((r) => setTimeout(r, 400))
        if (reject) throw Error()
      }}
    />
  )
}
