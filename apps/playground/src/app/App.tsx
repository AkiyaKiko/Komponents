import { MotionPanel, initialMotion } from '../components/preview/MotionPanel'
import { attributes } from '../demos/common'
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
    ['tabs', 'collapsible', 'page-progress', 'notification'].includes(entry.id)
  const options = motion.enabled
    ? {
        motion: motion.enter,
        ...(list && motion.stagger ? { stagger: motion.interval } : {}),
        exitMotion: motion.exit,
        motionDuration: motion.duration,
        ...(!motion.visible ? { motionVisible: false } : {}),
      }
    : {}
  const attrs = attributes({ ...options }) + (!motion.visible ? ' motionVisible={false}' : '')
  const values = { ...props }
  for (const [key, control] of Object.entries(entry.controls)) {
    if (control.type === 'number' && values[key] === '') values[key] = entry.defaults[key]!
  }
  if (entry.id === 'slider')
    values.defaultValue = Math.min(Number(values.max), Number(values.defaultValue))
  if (entry.id === 'progress' && Number(values.value) > Number(values.max))
    values.value = values.max!
  const raw = entry.code(values)
  const code =
    raw.includes('{...options}') && !['button', 'badge', 'input', 'card'].includes(entry.id)
      ? raw.replace(/\s+\{\.\.\.options\}/g, attrs)
      : raw.replace('<' + entry.title, '<' + entry.title + attrs)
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
          <div className="control-column">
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
