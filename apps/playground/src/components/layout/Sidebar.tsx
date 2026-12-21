import { useReference } from '../../registry/reference'
import { useEffect, useRef, useState } from 'react'
import { Box, Search, X } from 'lucide-react'
import { categories, entries } from '../../registry/component-registry'
import { Illustration } from './Illustration'

type SidebarProps = { active: string; open: boolean; onClose: () => void }

export function Sidebar({ active, open, onClose }: SidebarProps) {
  const [term, setTerm] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const catalog = useReference()
  const query = term.toLowerCase().replace(/[\s-]/g, '')
  const results = entries.filter(({ id, title }) =>
    [title, ...(catalog?.[id]?.names ?? [])].some((name) => name.toLowerCase().includes(query)),
  )
  const [mobile, setMobile] = useState(() => matchMedia('(max-width: 820px)').matches)

  useEffect(() => {
    const media = matchMedia('(max-width: 820px)')
    const change = () => setMobile(media.matches)
    const shortcut = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        !media.matches &&
        !document.querySelector('dialog[open]') &&
        !(
          (event.target instanceof HTMLElement && event.target.isContentEditable) ||
          event.target instanceof HTMLInputElement ||
          event.target instanceof HTMLTextAreaElement
        )
      ) {
        event.preventDefault()
        input.current?.select()
      }
    }
    media.addEventListener('change', change)
    window.addEventListener('keydown', shortcut)
    return () => {
      media.removeEventListener('change', change)
      window.removeEventListener('keydown', shortcut)
    }
  }, [])
  useEffect(() => {
    if (open && mobile) dialog.current?.showModal()
    else dialog.current?.close()
  }, [open, mobile])
  useEffect(() => {
    if (!term) document.querySelector('aside [aria-current]')?.scrollIntoView({ block: 'nearest' })
  }, [active, term, open])
  const finish = () => {
    setTerm('')
    onClose()
  }

  const content = (
    <aside className="k-scroll">
      <div className="sidebar-top">
        <div className="search">
          <Search size={16} />
          <input
            aria-label="Search components"
            placeholder="Search components"
            value={term}
            ref={input}
            onChange={(e) => setTerm(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && term) {
                e.preventDefault()
                setTerm('')
              }
              if (e.key === 'Enter' && results[0]) {
                window.location.hash = (
                  results.find((e) => e.title.toLowerCase() === query) ?? results[0]
                ).id
                e.currentTarget.blur()
                finish()
              }
            }}
          />
          {term ? (
            <button
              aria-label="Clear search"
              onClick={() => {
                setTerm('')
                input.current?.focus()
              }}
            >
              <X size={15} />
            </button>
          ) : (
            !mobile && <kbd>/</kbd>
          )}
        </div>
        {mobile && (
          <button className="icon-btn" aria-label="Close menu" onClick={finish}>
            <X size={19} />
          </button>
        )}
      </div>
      <nav aria-label="Components">
        {categories.map((group) => {
          const members = results.filter((entry) => entry.category === group)
          if (!members.length) return null
          return (
            <section key={group}>
              <h2>{group}</h2>
              {members.map(({ id, title, icon: Icon }) => (
                <a
                  key={id}
                  href={'#' + id}
                  aria-current={id === active ? 'page' : undefined}
                  onClick={finish}
                >
                  <Icon aria-hidden size={17} />
                  {title}
                </a>
              ))}
            </section>
          )
        })}
        {!results.length && <p role="status">No components found</p>}
      </nav>
      <div className="sidebar-foot">
        <Illustration />
        <div>
          <Box size={16} /> Komponents <span>{entries.length} items</span>
        </div>
      </div>
    </aside>
  )

  return mobile ? (
    <dialog
      ref={dialog}
      className="nav-dialog"
      aria-label="Components"
      onClose={finish}
      onClick={(e) => {
        if (e.target === dialog.current) finish()
      }}
    >
      {content}
    </dialog>
  ) : (
    content
  )
}
