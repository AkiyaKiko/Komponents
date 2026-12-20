import { useState } from 'react'
import { Slider } from '@komponents/ui'
import { ChevronDown, RotateCcw, SlidersHorizontal } from 'lucide-react'
import type { Entry, Props } from '../../registry/types'
import { icons } from '../../demos/button.demo'

interface PropsPanelProps {
  entry: Entry
  values: Props
  update: (name: string, value: Props[string]) => void
  reset: () => void
}

const names: Record<string, string> = {
  sm: 'Small',
  md: 'Medium',
  lg: 'Large',
  ArrowRight: 'Arrow right',
}
function displayName(value: string | number) {
  return names[value] ?? String(value).replace(/^./, (c) => c.toUpperCase())
}

export function PropsPanel({ entry, values, update, reset }: PropsPanelProps) {
  const [selected, setSelected] = useState(entry.buttonSlots?.[0])
  function renderField([key, control]: [string, Entry['controls'][string]]) {
    if (key.includes('.')) {
      const [slot, field] = key.split('.')
      if (slot !== selected) return null
      if (
        (field === 'motionDuration' || field === 'exitMotion') &&
        values[slot + '.motion'] === 'none'
      )
        return null
    }
    if (
      entry.id === 'page-progress' &&
      ((key === 'value' && values.automatic) || (key === 'trickleInterval' && !values.automatic))
    )
      return null
    if (
      entry.id === 'progress' &&
      ((['valuePosition', 'valueFormat'].includes(key) && !values.showValue) ||
        (['angle', 'radius', 'direction'].includes(key) && values.shape === 'line') ||
        (key === 'cycleDuration' && values.effect === 'none'))
    )
      return null
    if (
      entry.id === 'table' &&
      ((key === 'editTrigger' && !values.editable) ||
        (key === 'deleteDuration' && values.deleteEffect === 'none'))
    )
      return null
    if (
      entry.id === 'textarea' &&
      !values.richText &&
      ['showToolbar', 'floatingToolbar'].includes(key)
    )
      return null
    if (
      entry.id === 'slider' &&
      ((key === 'endValue' && !values.range) || (key === 'suffix' && !values.showValue))
    )
      return null
    if (entry.id === 'checkbox' && key === 'defaultChecked' && values.indeterminate) return null
    if (entry.id === 'accordion' && key === 'collapsible' && values.multiple) return null
    const value = values[key]!
    const id = 'property-' + key
    const label = (
      <label id={id + '-label'} htmlFor={id} title={control.description}>
        {control.label}
      </label>
    )
    if (control.type === 'boolean')
      return (
        <div className="switch-row" key={key}>
          {label}
          <button role="switch" aria-checked={!!value} id={id} onClick={() => update(key, !value)}>
            <span />
          </button>
        </div>
      )
    if (control.type === 'number')
      return (
        <div className="field" key={key}>
          {label}
          <div className={control.rangeLabel ? 'range-field' : undefined}>
            {control.rangeLabel && (
              <Slider
                showValue={false}
                min={control.min}
                max={control.max}
                step={control.step ?? 1}
                labels={[control.rangeLabel]}
                value={[Number(value)]}
                onValueChange={([next]) => {
                  if (next !== undefined) update(key, next)
                }}
              />
            )}
            <input
              id={id}
              type="number"
              min={control.min}
              max={control.max}
              step={control.step ?? 1}
              value={value as number | string}
              onChange={(e) =>
                update(
                  key,
                  e.target.value === ''
                    ? ''
                    : Math.max(
                        control.min,
                        Math.min(control.max ?? Infinity, e.target.valueAsNumber),
                      ),
                )
              }
              onBlur={() => {
                if (value === '') update(key, entry.defaults[key]!)
              }}
            />
          </div>
        </div>
      )
    if (control.type === 'text')
      return (
        <div className="field" key={key}>
          {label}
          <input
            id={id}
            value={String(value)}
            onChange={(event) => update(key, event.target.value)}
          />
        </div>
      )
    if (control.segmented)
      return (
        <div className="field" key={key}>
          {label}
          <div className="segments" role="group" id={id} aria-labelledby={id + '-label'}>
            {control.options.map((option) => (
              <button
                key={option}
                aria-pressed={value === option}
                onClick={() => update(key, option)}
              >
                {displayName(option)}
              </button>
            ))}
          </div>
        </div>
      )
    const options =
      key === 'valuePosition'
        ? control.options.filter((item) =>
            values.shape === 'gauge' ? item !== 'left' && item !== 'right' : item !== 'center',
          )
        : control.options
    const Icon =
      key === 'icon' || key.endsWith('.icon') ? icons[value as keyof typeof icons] : undefined
    return (
      <div className="field" key={key}>
        {label}
        <div className="select-wrap">
          {Icon && <Icon size={16} aria-hidden />}
          <select
            className="k-select"
            id={id}
            value={String(value)}
            onChange={(e) => update(key, options[e.currentTarget.selectedIndex]!)}
          >
            {options.map((option) => (
              <option key={option} value={option}>
                {displayName(option)}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden />
        </div>
      </div>
    )
  }
  const groups = new Map<string, React.ReactNode[]>()
  const fields: React.ReactNode[] = []
  const actions: React.ReactNode[] = []
  for (const item of Object.entries(entry.controls)) {
    const field = renderField(item)
    if (!field) continue
    const [key, { group }] = item
    if (group) {
      if (!groups.has(group)) groups.set(group, [])
      groups.get(group)!.push(field)
    } else if (key.includes('.')) actions.push(field)
    else fields.push(field)
  }
  return (
    <section className="panel props-panel" aria-label="Properties">
      <header className="panel-head">
        <h2>
          <SlidersHorizontal size={17} />
          Properties
        </h2>
        <button className="text-btn reset" onClick={reset}>
          <RotateCcw size={14} />
          Reset
        </button>
      </header>
      <div className="fields">
        {fields}
        {groups.size > 0 && (
          <div className="property-groups">
            {Array.from(groups, ([name, items]) => (
              <div className="property-group" role="group" aria-label={name} key={name}>
                <h3>{name}</h3>
                {items}
              </div>
            ))}
          </div>
        )}
        {entry.buttonSlots && entry.buttonSlots.length > 1 && (
          <div className="segments action-picker" role="group" aria-label="Configure button">
            {entry.buttonSlots.map((slot) => (
              <button key={slot} aria-pressed={slot === selected} onClick={() => setSelected(slot)}>
                {displayName(slot)}
              </button>
            ))}
          </div>
        )}

        {actions}
      </div>
    </section>
  )
}
