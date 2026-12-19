import { motionPresets, type MotionPreset } from '@komponents/ui'
import { Waves, ChevronDown } from 'lucide-react'

export const initialMotion = {
  enabled: false,
  stagger: false,
  interval: 80,
  enter: 'fade' as MotionPreset,
  exit: 'fade' as MotionPreset,
  duration: 320,
  visible: true,
}
type State = typeof initialMotion
export function MotionPanel({
  value,
  update,
  interactive,
  list,
}: {
  value: State
  update: (next: State) => void
  interactive: boolean
  list: boolean
}) {
  return (
    <section className="panel" aria-label="Motion settings">
      <header className="panel-head switch-row">
        <h2>
          <Waves size={17} />
          Motion
        </h2>
        <button
          role="switch"
          aria-label="Motion"
          aria-checked={value.enabled}
          onClick={() => update({ ...value, enabled: !value.enabled, visible: true })}
        >
          <span />
        </button>
      </header>
      {value.enabled && (
        <div className="fields">
          {(['enter', 'exit', 'duration'] as const).map((key) => (
            <div className="field" key={key}>
              <label htmlFor={'motion-' + key}>
                {key === 'enter' ? 'Enter' : key === 'exit' ? 'Exit' : 'Animation (ms)'}
              </label>
              <div className="select-wrap">
                <select
                  className="k-native-select"
                  id={'motion-' + key}
                  value={value[key]}
                  onChange={(e) =>
                    update({
                      ...value,
                      [key]: key === 'duration' ? Number(e.target.value) : e.target.value,
                    })
                  }
                >
                  {(key === 'duration' ? [160, 260, 320, 500, 800, 1200] : motionPresets).map(
                    (v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ),
                  )}
                </select>
                <ChevronDown size={16} aria-hidden />
              </div>
            </div>
          ))}
          {list && (
            <>
              <div className="switch-row">
                <label htmlFor="stagger">Stagger</label>
                <button
                  id="stagger"
                  role="switch"
                  aria-checked={value.stagger}
                  onClick={() => update({ ...value, stagger: !value.stagger, visible: true })}
                >
                  <span />
                </button>
              </div>
              {value.stagger && (
                <div className="field">
                  <label htmlFor="interval">Interval (ms)</label>
                  <input
                    type="number"
                    id="interval"
                    min={0}
                    max={1000}
                    value={value.interval}
                    onChange={(e) =>
                      update({
                        ...value,
                        interval: Math.min(1000, Math.max(0, Number(e.target.value))),
                      })
                    }
                  />
                </div>
              )}
            </>
          )}
          {interactive ? (
            <small>Interact with the preview to play the transition.</small>
          ) : (
            <button
              className="text-btn"
              onClick={() => update({ ...value, visible: !value.visible })}
            >
              {value.visible ? 'Play exit' : 'Play entrance'}
            </button>
          )}
        </div>
      )}
    </section>
  )
}
