import { useRef, useState } from 'react'
import { CodeXml, Download, X } from 'lucide-react'
import type { Entry } from '../../registry/types'
import { CodePanel } from './CodePanel'

type Source = { path: string; target?: string; content: string }
type RegistryItem = {
  files?: Source[]
  registryDependencies?: string[]
  css?: object
  cssVars?: object
}

// Resolve our own dependency URLs against the current preview, including local builds.
async function sources(id: string, seen = new Set<string>()): Promise<Source[]> {
  if (seen.has(id)) return []
  seen.add(id)
  const response = await fetch(new URL('r/' + id + '.json', document.baseURI))
  if (!response.ok) throw Error('Missing source for ' + id)
  const item: RegistryItem = await response.json()
  // Show the paths produced with the default shadcn aliases, including sibling imports.
  const files = (item.files ?? []).map(({ path, target, content }) => ({
    path: (target ?? path).split('/').at(-1) ?? path,
    content: content
      .replace(/@\/registry\/[^/]+\/[\w-]+\/ui\//g, '@/components/ui/')
      .replace(/@\/registry\/[^/]+\/[\w-]+\/lib\//g, '@/lib/'),
  }))
  if (item.css || item.cssVars)
    files.push({
      path: id + '.json',
      content: JSON.stringify({ cssVars: item.cssVars, css: item.css }, null, 2),
    })
  for (const url of item.registryDependencies ?? []) {
    const dep = new URL(url).pathname.match(/\/r\/([\w-]+)\.json$/)?.[1]
    if (dep) files.push(...(await sources(dep, seen)))
  }
  return files
}

export function Install({ entry, inline = false }: { entry: Entry; inline?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [files, setFiles] = useState<Source[]>([])
  const [error, setError] = useState(false)
  const registryUrl = (id: string) => new URL('r/' + id + '.json', document.baseURI).href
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
      setFiles(await sources(entry.id))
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
          file in your UI folder. The preview uses the default aliases. The CLI follows your project
          aliases and installs shared styles and helpers once. Set <code>data-k-style</code> on the
          HTML root to studio, grid or bloom.
        </p>
        {files.length ? (
          files.map((file) => (
            <CodePanel
              key={file.path}
              title={file.path}
              code={file.content}
              language={
                file.path.endsWith('.tsx') ? 'TSX' : file.path.endsWith('.json') ? 'JSON' : 'TS'
              }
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
