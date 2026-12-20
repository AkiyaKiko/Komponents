import { useRef, useState } from 'react'
import { CodeXml, Download, X } from 'lucide-react'
import type { Entry } from '../../registry/types'
import { CodePanel } from './CodePanel'

export function Install({ entry, inline = false }: { entry: Entry; inline?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [files, setFiles] = useState<{ path: string; content: string }[]>([])
  const [error, setError] = useState(false)
  const registryUrl = (id: string) => new URL('r/' + id + '.json', document.baseURI).href
  const url = registryUrl(entry.id)
  const ids = new Set([
    entry.id,
    ...Array.from(
      entry.code(entry.defaults).matchAll(/@\/components\/ui\/([a-z-]+)/g),
      (m) => m[1]!,
    ),
  ])
  const command = 'pnpm dlx shadcn@latest add ' + [...ids].map(registryUrl).join(' ')
  const show = async () => {
    dialog.current?.showModal()
    if (files.length) return
    setError(false)
    try {
      const response = await fetch(url)
      if (!response.ok) throw Error()
      const item = await response.json()
      setFiles(item.files)
    } catch {
      setError(true)
    }
  }
  const install = <CodePanel title="Install" language="CLI" code={command} />
  return (
    <>
      {inline ? (
        <section className="panel props-panel install-card">
          {install}
          <p>Run in a React project configured for shadcn and Tailwind CSS v4.</p>
          <button className="text-btn" onClick={show}>
            <CodeXml size={16} />
            View source
          </button>
        </section>
      ) : (
        <button className="text-btn install-btn" onClick={show}>
          <Download size={16} />
          Install
        </button>
      )}
      <dialog
        ref={dialog}
        className="source-modal k-scroll"
        aria-label={entry.title + ' source'}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close()
        }}
      >
        <header>
          <h2>{entry.title}</h2>
          <button className="icon-btn" onClick={() => dialog.current?.close()} aria-label="Close">
            <X size={18} />
          </button>
        </header>
        {install}
        <p>
          Run this command from your shadcn project while the registry is online. Edit the installed
          file in your UI folder. The source below uses the shared cn helper and theme colors.
        </p>
        {files.length ? (
          files.map((file) => (
            <CodePanel
              key={file.path}
              title={file.path.replace(/^ui\//, '')}
              code={file.content}
              language={file.path.endsWith('.tsx') ? 'TSX' : 'TS'}
            />
          ))
        ) : (
          <p role="status">
            {error ? 'Source unavailable. Rebuild the registry and try again.' : 'Loading source…'}
          </p>
        )}
      </dialog>
    </>
  )
}
