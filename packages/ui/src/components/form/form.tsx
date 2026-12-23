'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useId, useState } from 'react'
import { Input } from '../input/input.js'
import { Button } from '../button/button.js'
export type FormField = {
  name: string
  label: string
  initial?: string
  type?: 'text' | 'email' | 'password'
  required?: boolean
  validate?: (value: string, values: Record<string, string>) => string | undefined
}
export type FormProps = MotionProps &
  Pick<ComponentProps<'div'>, 'className'> & {
    fields: FormField[]
    submitLabel?: string
    live?: boolean
    disabled?: boolean
    onSubmit: (values: Record<string, string>) => void | Promise<void>
  }
export function Form({
  fields,
  submitLabel = 'Submit',
  live,
  disabled,
  onSubmit,
  className,
  ...motion
}: FormProps) {
  const id = useId()
  const [values, set] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.name, f.initial ?? ''])),
  )
  const [touched, touch] = useState<string[]>([]),
    [busy, wait] = useState(false),
    [message, report] = useState('')
  const errors = fields.map((f) => {
    const v = values[f.name] ?? ''
    return f.required && !v.trim()
      ? 'Required'
      : f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? 'Enter a valid email'
        : f.validate?.(v, values)
  })
  return (
    <form
      noValidate
      {...motionProps(motion)}
      className={cn('komponents grid gap-3 w-72 max-w-full text-sm text-foreground', className)}
      onSubmit={async (e) => {
        e.preventDefault()
        if (busy || disabled) return
        touch(fields.map((f) => f.name))
        const bad = errors.findIndex(Boolean)
        if (bad >= 0) {
          document.getElementById(id + bad)?.focus()
          return
        }
        wait(true)
        report('')
        try {
          await onSubmit(values)
          report('Submitted')
        } catch {
          report('Submission failed. Try again.')
        } finally {
          wait(false)
        }
      }}
    >
      {fields.map((f, i) => {
        const error = touched.includes(f.name) && errors[i]
        return (
          <div key={f.name} className="komponents grid gap-1">
            <label htmlFor={id + i}>{f.label}</label>
            <Input
              id={id + i}
              name={f.name}
              type={f.type}
              required={f.required}
              disabled={busy || disabled}
              aria-invalid={!!error}
              aria-describedby={error ? id + i + '-error' : undefined}
              value={values[f.name] ?? ''}
              onChange={(e) => {
                report('')
                set({ ...values, [f.name]: e.target.value })
                if (live && !touched.includes(f.name)) touch([...touched, f.name])
              }}
            />
            {error && (
              <span className="komponents text-destructive" role="alert" id={id + i + '-error'}>
                {error}
              </span>
            )}
          </div>
        )
      })}
      <Button type="submit" disabled={busy || disabled}>
        {busy ? 'Submitting…' : submitLabel}
      </Button>
      <output>{message}</output>
    </form>
  )
}
