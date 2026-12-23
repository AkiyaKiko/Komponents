'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useState, useEffect, useId, useRef, type ReactNode } from 'react'
import { Input } from '../input/input.js'
export type Choice = {
  value: string
  label: string
  group?: string
  shortcut?: string
  disabled?: boolean
}
export type ComboboxProps = MotionProps &
  Pick<ComponentProps<'div'>, 'className'> & {
    items: Choice[]
    multiple?: boolean
    disabled?: boolean
    placeholder?: string
    value?: string[]
    defaultValue?: string[]
    onValueChange?: (values: string[]) => void
    loadOptions?: (query: string, signal: AbortSignal) => Promise<Choice[]>
    delay?: number
    renderOption?: (item: Choice) => ReactNode
    inline?: boolean
    emptyText?: string
  }
export function Combobox({
  items,
  multiple,
  disabled,
  placeholder = 'Search',
  value,
  defaultValue = [],
  onValueChange,
  loadOptions,
  delay = 200,
  renderOption,
  inline,
  emptyText = 'No results',
  className,
  ...motion
}: ComboboxProps) {
  const id = useId(),
    input = useRef<HTMLInputElement>(null)
  const [local, set] = useState(defaultValue),
    [q, query] = useState(''),
    [open, show] = useState(false),
    [index, focus] = useState(0)
  const [remote, results] = useState<Choice[]>([]),
    [status, message] = useState('')
  const [labels, remember] = useState<Record<string, string>>({})
  const selected = value ?? local,
    expanded = !!inline || (open && !disabled)
  useEffect(() => {
    if (!loadOptions || !expanded) return
    const abort = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const data = await loadOptions(q, abort.signal)
        if (!abort.signal.aborted) {
          results(data)
          message('')
        }
      } catch {
        if (!abort.signal.aborted) message('Search failed')
      }
    }, delay)
    return () => {
      clearTimeout(timer)
      abort.abort()
    }
  }, [q, loadOptions, expanded, delay])
  const groups = new Map<string, Choice[]>()
  for (const item of loadOptions ? remote : items) {
    if (!loadOptions && !item.label.toLowerCase().includes(q.trim().toLowerCase())) continue
    const key = item.group ?? ''
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(item)
  }
  const choices = [...groups.values()].flat().filter((o) => !o.disabled)
  const active = choices[index] ?? choices[0]
  const activeId = expanded && active ? id + '-' + choices.indexOf(active) : undefined
  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' })
  }, [activeId])
  function change(next: string[]) {
    set(next)
    onValueChange?.(next)
  }
  function search(text: string) {
    query(text)
    focus(0)
    show(true)
    if (loadOptions && (q !== text || !expanded)) {
      results([])
      message('Searching…')
    }
  }
  function choose(item: Choice) {
    if (item.disabled || disabled) return
    remember({ ...labels, [item.value]: item.label })
    change(
      multiple
        ? selected.includes(item.value)
          ? selected.filter((v) => v !== item.value)
          : [...selected, item.value]
        : [item.value],
    )
    search('')
    input.current?.focus()
    if (!multiple) show(false)
  }
  const label = (v: string) =>
    items.find((i) => i.value === v)?.label ??
    (Object.hasOwn(labels, v) ? labels[v] : undefined) ??
    v
  return (
    <div
      {...motionProps(motion)}
      className={cn('komponents relative w-80 max-w-full text-sm text-foreground', className)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          show(false)
          if (!inline) query('')
        }
      }}
    >
      {multiple && selected.length > 0 && (
        <div className="komponents flex flex-wrap gap-1 mb-2">
          {selected.map((v) => (
            <button
              key={v}
              type="button"
              disabled={disabled}
              aria-label={'Remove ' + label(v)}
              className="komponents rounded-md border-0 px-2 py-1 bg-accent text-accent-foreground cursor-pointer"
              onClick={() => {
                change(selected.filter((x) => x !== v))
                input.current?.focus()
              }}
            >
              {label(v)} ×
            </button>
          ))}
        </div>
      )}
      <Input
        ref={input}
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-label={placeholder}
        aria-expanded={expanded}
        aria-controls={expanded ? id : undefined}
        aria-activedescendant={activeId}
        disabled={disabled}
        placeholder={placeholder}
        value={!expanded && !multiple && selected.length ? label(selected[0]!) : q}
        onFocus={() => search(q)}
        onClick={() => {
          if (!open) search(q)
        }}
        onChange={(e) => search(e.target.value)}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            if (!expanded) search(q)
            focus(
              ((expanded ? choices.indexOf(active!) : e.key === 'ArrowDown' ? -1 : 0) +
                (e.key === 'ArrowDown' ? 1 : -1) +
                choices.length) %
                (choices.length || 1),
            )
          }
          if (e.key === 'Enter' && expanded) {
            e.preventDefault()
            if (active) choose(active)
          }
          if (e.key === 'Escape' && !inline) {
            show(false)
            query('')
          }
          if (e.key === 'Backspace' && !q && multiple) change(selected.slice(0, -1))
        }}
      />
      {expanded && (
        <div
          id={id}
          role="listbox"
          aria-label={placeholder}
          aria-multiselectable={!!multiple}
          className={cn(
            'komponents k-scroll box-border mt-1 max-h-56 overflow-auto rounded-lg p-1 bg-card text-foreground',
            !inline && 'absolute z-50 w-full shadow-md border border-solid border-border',
          )}
        >
          {!groups.size && (
            <div role="status" className="komponents p-3 text-muted-foreground">
              {(loadOptions && status) || emptyText}
            </div>
          )}
          {[...groups].map(([group, list]) => (
            <div role="group" aria-label={group || undefined} key={group}>
              {group && (
                <div className="komponents p-2 text-xs font-medium text-muted-foreground">
                  {group}
                </div>
              )}
              {list.map((o) => (
                <div
                  key={o.value}
                  role="option"
                  id={o.disabled ? undefined : id + '-' + choices.indexOf(o)}
                  aria-selected={selected.includes(o.value)}
                  aria-disabled={!!o.disabled}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(o)}
                  onMouseMove={() => {
                    if (!o.disabled) focus(choices.indexOf(o))
                  }}
                  className={cn(
                    'komponents flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer',
                    o.disabled && 'opacity-50',
                    active === o && 'bg-accent text-accent-foreground',
                  )}
                >
                  {renderOption ? renderOption(o) : o.label}
                  {selected.includes(o.value) && ' ✓'}
                  {o.shortcut && (
                    <kbd className="komponents ml-auto text-xs text-muted-foreground">
                      {o.shortcut}
                    </kbd>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
