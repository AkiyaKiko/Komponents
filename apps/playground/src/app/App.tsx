import { MotionPanel, initialMotion } from '../components/preview/MotionPanel'
import { usageCode } from '../registry/usage'
import { useEffect, useState } from 'react'
import { currentEntry } from '../registry/component-registry'
import type { Entry, Props } from '../registry/types'
import { Sidebar } from '../components/layout/Sidebar'
import { Topbar } from '../components/layout/Topbar'
import { PreviewPanel } from '../components/preview/PreviewPanel'
import { CodePanel } from '../components/preview/CodePanel'
import { PropsPanel } from '../components/preview/PropsPanel'

import { Install } from '../components/preview/Install'
function Demo({ entry }: { entry: Entry }) {
  const [props, setProps] = useState<Props>(entry.defaults)
  const [revision, setRevision] = useState(0)

  const [motion, setMotion] = useState(initialMotion)
  const list = [
    'list',
    'description-list',
    'stack',
    'skeleton',
    'notification',
    'grid',
    'table',
    'scroll-area',
    'accordion',
    'radio-group',
    'dropdown-menu',
    'context-menu',
  ].includes(entry.id)
  const interactive =
    entry.category === 'Overlays' ||
    ['video-player', 'tabs', 'collapsible', 'page-progress', 'notification'].includes(entry.id)
  const options = motion.enabled
    ? {
        motion: motion.enter,
        ...(list && motion.stagger ? { stagger: motion.interval } : {}),
        exitMotion: motion.exit,
        motionDuration: motion.duration,
        ...(!motion.visible ? { motionVisible: false } : {}),
      }
    : {}
  const values = { ...props }
  for (const [key, control] of Object.entries(entry.controls)) {
    if (control.type === 'number' && values[key] === '') values[key] = entry.defaults[key]!
  }
  if (entry.id === 'pagination')
    values.current = Math.min(Number(values.current), Number(values.count))
  if (entry.id === 'slider') {
    const max = Number(values.max)
    const min = Math.min(max - 1, Number(values.min))
    const step = Math.min(max - min, Number(values.step))
    const snap = (n: number) =>
      Math.max(min, Math.min(max, min + Math.round((n - min) / step) * step))
    values.min = min
    values.step = step
    values.defaultValue = snap(Number(values.defaultValue))
    values.endValue = Math.max(values.defaultValue, snap(Number(values.endValue)))
  }
  if (entry.id === 'progress' && Number(values.value) > Number(values.max))
    values.value = values.max!
  if (
    entry.id === 'progress' &&
    (values.shape === 'line'
      ? values.valuePosition === 'center'
      : ['left', 'right'].includes(String(values.valuePosition)))
  )
    values.valuePosition = 'bubble'
  const code = usageCode(entry, values, options)
  return (
    <main>
      <div className="workbench">
        <header className="intro">
          <div className="demo-heading">
            <h1>{entry.title}</h1>
            <Install entry={entry} />
          </div>
          <p>{entry.description}</p>
        </header>
        <div className="panels" data-example={entry.id}>
          <PreviewPanel key={revision}>{entry.preview(values, options)}</PreviewPanel>
          <div className="control-column k-scroll">
            <MotionPanel list={list} value={motion} update={setMotion} interactive={interactive} />
            {Object.keys(entry.controls).length ? (
              <PropsPanel
                entry={entry}
                values={props}
                update={(key, value) => setProps((prev) => ({ ...prev, [key]: value }))}
                reset={() => {
                  setMotion(initialMotion)
                  setProps(entry.defaults)
                  setRevision((v) => v + 1)
                }}
              />
            ) : (
              <Install entry={entry} inline />
            )}
          </div>
          <CodePanel code={code} />
        </div>
      </div>
    </main>
  )
}

export function App() {
  const [entry, setEntry] = useState(currentEntry)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onHashChange = () => {
      setEntry(currentEntry())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  useEffect(() => {
    document.title = entry.title + ' · Komponents Playground'
  }, [entry])

  return (
    <>
      <Topbar openMenu={() => setOpen(true)} />
      <div className="shell">
        <Sidebar active={entry.id} open={open} onClose={() => setOpen(false)} />
        <Demo entry={entry} key={entry.id} />
      </div>
    </>
  )
}
