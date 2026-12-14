import { useEffect, useRef, useState } from 'react'
import { BookOpen, Menu, Monitor, Moon, Sun, X } from 'lucide-react'
import { CodePanel } from '../preview/CodePanel'

const themes = { light: Sun, dark: Moon, system: Monitor }
type Theme = keyof typeof themes

function ModeSwitch() {
  const [mode, setMode] = useState<Theme>(() => {
    const saved = localStorage.getItem('komponents-mode')
    return saved === 'system' || saved === 'dark' ? saved : 'light'
  })
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = () =>
      document.documentElement.classList.toggle(
        'dark',
        mode === 'dark' || (mode === 'system' && media.matches),
      )
    sync()
    localStorage.setItem('komponents-mode', mode)
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [mode])
  return (
    <div className="segments modes" role="group" aria-label="Theme">
      {(Object.keys(themes) as Theme[]).map((option) => {
        const Icon = themes[option]
        return (
          <button
            key={option}
            type="button"
            title={option + ' theme'}
            aria-label={option + ' theme'}
            aria-pressed={option === mode}
            onClick={() => setMode(option)}
          >
            <Icon size={16} />
          </button>
        )
      })}
    </div>
  )
}

export function Topbar({ openMenu }: { openMenu: () => void }) {
  const guide = useRef<HTMLDialogElement>(null)
  return (
    <header className="topbar">
      <button className="icon-btn menu-trigger" aria-label="Browse components" onClick={openMenu}>
        <Menu size={21} />
      </button>
      <a href="#button" className="wordmark">
        <img src="/mark.svg" width="33" height="33" alt="" />
        Komponents
      </a>
      <span className="app-title">Playground</span>
      <div className="tools">
        <button
          className="text-btn"
          onClick={() => guide.current?.showModal()}
          aria-label="Quick start"
        >
          <BookOpen size={17} />
          <span>Quick start</span>
        </button>
        <span className="separator" />
        <ModeSwitch />
      </div>
      <dialog
        ref={guide}
        className="guide"
        aria-labelledby="guide-title"
        onClick={(e) => {
          if (e.target === guide.current) guide.current.close()
        }}
      >
        <article>
          <header>
            <h2 id="guide-title">Quick start</h2>
            <button className="icon-btn" aria-label="Close" onClick={() => guide.current?.close()}>
              <X size={18} />
            </button>
          </header>
          <p>
            Use the local package in a React 19 app. From the workspace root, run{' '}
            <code>pnpm build:ui</code> and add <code>@komponents/ui</code> as a workspace
            dependency.
          </p>
          <p>Import the stylesheet once in your app entry. All component styles are included.</p>
          <CodePanel
            code={
              'import "@komponents/ui/styles.css"\nimport { Button } from "@komponents/ui"\n\n<Button>Save changes</Button>'
            }
          />
          <p>
            Set <code>className="dark"</code> on a parent for dark mode. Examples with icons use{' '}
            <code>lucide-react</code>.
          </p>
        </article>
      </dialog>
    </header>
  )
}
