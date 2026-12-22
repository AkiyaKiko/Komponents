import { Select } from '@komponents/ui'
import { useEffect, useRef, useState } from 'react'
import { BookOpen, BookMarked, Menu, Monitor, Moon, Sun, X } from 'lucide-react'
import { CodePanel } from '../preview/CodePanel'

const themes = { light: Sun, dark: Moon, system: Monitor }
type Theme = keyof typeof themes

function DesignSwitch() {
  const [design, setDesign] = useState(() => {
    const saved = localStorage.getItem('komponents-style')
    return saved === 'grid' || saved === 'bloom' ? saved : 'studio'
  })
  useEffect(() => {
    document.documentElement.dataset.kStyle = design
    localStorage.setItem('komponents-style', design)
  }, [design])
  return (
    <Select
      className="design-picker"
      aria-label="Design style"
      title="Design style"
      value={design}
      onChange={(event) => setDesign(event.target.value)}
    >
      <option value="studio">Studio</option>
      <option value="grid">Grid</option>
      <option value="bloom">Bloom</option>
    </Select>
  )
}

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
        <img src="./mark.svg" width="33" height="33" alt="" />
        Komponents
      </a>
      <span className="app-title">Playground</span>
      <div className="tools">
        <a
          className="text-btn"
          aria-label="Storybook"
          href={import.meta.env.DEV ? 'http://localhost:6006/' : './storybook/'}
          target="_blank"
          rel="noopener noreferrer"
        >
          <BookMarked size={17} />
          <span>Storybook</span>
        </a>
        <button
          className="text-btn"
          onClick={() => guide.current?.showModal()}
          aria-label="Quick start"
        >
          <BookOpen size={17} />
          <span>Quick start</span>
        </button>
        <span className="separator" />
        <DesignSwitch />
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
            Start with a React 19 project using Tailwind CSS v4. Run this in your project if you
            haven't set up shadcn yet.
          </p>
          <CodePanel title="Setup" language="CLI" code="pnpm dlx shadcn@latest init" />
          <p>
            Choose a component, open Install and run its command. The CLI copies editable React
            files into your UI folder.
          </p>
          <p>
            Prefer a local copy? From the Komponents repository, run{' '}
            <code>pnpm ui add button --cwd ../my-app</code> and follow the printed instructions.
          </p>
          <p>
            Set <code>data-k-style="studio"</code>, <code>"grid"</code> or <code>"bloom"</code> on
            <code> &lt;html&gt;</code> to switch all components. Add <code>class="dark"</code> for
            dark mode. Examples with icons also use <code>lucide-react</code>.
          </p>
          <p>
            AI reference · <a href="./llms.txt">Component guide</a> ·{' '}
            <a href="./ai/index.json">JSON index</a> · <a href="./ai/design.md">Design tokens</a>
          </p>
        </article>
      </dialog>
    </header>
  )
}
