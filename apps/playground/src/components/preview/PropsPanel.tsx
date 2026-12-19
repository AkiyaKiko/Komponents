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
        {Object.entries(entry.controls).map(([key, control]) => {
          if (
            entry.id === 'page-progress' &&
            ((key === 'value' && values.automatic) ||
              (key === 'trickleInterval' && !values.automatic))
          )
            return null
          if (
            entry.id === 'progress' &&
            ((key === 'angle' && values.shape !== 'circle') ||
              (['radius', 'direction'].includes(key) && values.shape === 'line') ||
              (key === 'cycleDuration' && values.effect === 'none'))
          )
            return null
          if (
            entry.id === 'table' &&
            ((key === 'editTrigger' && !values.editable) ||
              (key === 'deleteDuration' && values.deleteEffect === 'none'))
          )
            return null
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
                <button
                  role="switch"
                  aria-checked={!!value}
                  id={id}
                  onClick={() => update(key, !value)}
                >
                  <span />
                </button>
              </div>
            )
          if (control.type === 'number')
            return (
              <div className="field" key={key}>
                {label}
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
          const Icon = key === 'icon' ? icons[value as keyof typeof icons] : undefined
          return (
            <div className="field" key={key}>
              {label}
              <div className="select-wrap">
                {Icon && <Icon size={16} aria-hidden />}
                <select
                  className="k-select"
                  id={id}
                  value={String(value)}
                  onChange={(e) => update(key, control.options[e.currentTarget.selectedIndex]!)}
                >
                  {control.options.map((option) => (
                    <option key={option} value={option}>
                      {displayName(option)}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
