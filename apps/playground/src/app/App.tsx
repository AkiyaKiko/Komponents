import { useEffect, useState } from 'react'
import { currentEntry } from '../registry/component-registry'
import type { Entry, Props } from '../registry/types'
import { Sidebar } from '../components/layout/Sidebar'
import { Topbar } from '../components/layout/Topbar'
import { PreviewPanel } from '../components/preview/PreviewPanel'
import { CodePanel } from '../components/preview/CodePanel'
import { PropsPanel } from '../components/preview/PropsPanel'

function Demo({ entry }: { entry: Entry }) {
  const [props, setProps] = useState<Props>(entry.defaults)
  const [revision, setRevision] = useState(0)
  return (
    <main>
      <div className="workbench">
        <header className="intro">
          <h1>{entry.title}</h1>
          <p>{entry.description}</p>
        </header>
        <div className="panels">
          <PreviewPanel key={revision}>{entry.preview(props)}</PreviewPanel>
          <PropsPanel
            entry={entry}
            values={props}
            update={(key, value) => setProps((prev) => ({ ...prev, [key]: value }))}
            reset={() => {
              setProps(entry.defaults)
              setRevision((v) => v + 1)
            }}
          />
          <CodePanel code={entry.code(props)} />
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
