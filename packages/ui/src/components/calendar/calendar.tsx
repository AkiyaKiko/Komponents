'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useState, useRef } from 'react'
import { Button } from '../button/button.js'
function iso(d: Date) {
  return [
    String(d.getFullYear()).padStart(4, '0'),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
}
function valid(s: string) {
  return /^\d{4}-\d\d-\d\d$/.test(s) && iso(new Date(s + 'T12:00')) === s
}
export type CalendarProps = MotionProps &
  Pick<ComponentProps<'div'>, 'className'> & {
    value?: string
    defaultValue?: string
    onValueChange?: (date: string) => void
    min?: string
    max?: string
    monday?: boolean
  }
export function Calendar({
  value,
  defaultValue = '',
  onValueChange,
  min = '',
  max = '',
  monday,
  className,
  ...motion
}: CalendarProps) {
  const [local, set] = useState(defaultValue)
  const selected = value ?? local
  const first = valid(min) ? min : '0001-01-01',
    last = valid(max) ? max : '9999-12-31'
  const bound = (s: string) => (s < first ? first : s > last ? last : s)
  const [cursor, move] = useState(bound(valid(selected) ? selected : iso(new Date())))
  const ref = useRef<HTMLDivElement>(null)
  const date = new Date(bound(cursor) + 'T12:00')
  const day = (n: number, month = 0) => {
    const d = new Date(date)
    d.setMonth(date.getMonth() + month, n)
    return d
  }
  const offset = (day(1).getDay() + (monday ? 6 : 0)) % 7
  return (
    <div
      {...motionProps(motion)}
      className={cn(
        'komponents box-border bg-card text-foreground border border-solid border-border rounded-lg p-3 w-72 max-w-full text-sm',
        className,
      )}
    >
      <div className="komponents flex justify-between items-center mb-2">
        {[-1, 1].map((n) => (
          <Button
            key={n}
            className={n > 0 ? 'order-2' : undefined}
            type="button"
            variant="soft"
            size="sm"
            aria-label={n < 0 ? 'Previous month' : 'Next month'}
            disabled={n < 0 ? iso(day(0)) < first : iso(day(1, 1)) > last}
            onClick={() => move(bound(iso(day(1, n))))}
          >
            {n < 0 ? '‹' : '›'}
          </Button>
        ))}
        <strong aria-live="polite" className="komponents order-1">
          {date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </strong>
      </div>
      <div ref={ref} className="komponents grid grid-cols-7 text-center gap-1">
        {(monday ? 'MTWTFSS' : 'SMTWTFS').split('').map((d, i) => (
          <span key={i} className="komponents text-xs text-muted-foreground py-1">
            {d}
          </span>
        ))}
        {Array.from({ length: day(0, 1).getDate() }, (_, i) => {
          const key = iso(day(i + 1))
          return (
            <button
              type="button"
              key={key}
              aria-label={key}
              aria-pressed={key === selected}
              disabled={bound(key) !== key}
              tabIndex={key === bound(cursor) ? 0 : -1}
              style={{ gridColumnStart: i ? undefined : offset + 1 }}
              className={cn(
                'komponents aspect-square p-0 rounded-md border-0 cursor-pointer disabled:opacity-40 focus-visible:outline-ring',
                key === selected
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-transparent text-foreground hover:bg-accent',
              )}
              onClick={() => {
                move(key)
                set(key)
                onValueChange?.(key)
              }}
              onKeyDown={(e) => {
                const delta: Record<string, number> = {
                  ArrowDown: 7,
                  ArrowUp: -7,
                  ArrowLeft: -1,
                  ArrowRight: 1,
                }
                if (!delta[e.key]) return
                e.preventDefault()
                move(bound(iso(day(i + 1 + delta[e.key]!))))
                requestAnimationFrame(() =>
                  ref.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus(),
                )
              }}
            >
              {i + 1}
            </button>
          )
        })}
      </div>
    </div>
  )
}
