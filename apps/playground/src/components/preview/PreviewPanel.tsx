import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Eye, Grip, Maximize, Minimize, Minus, Plus } from 'lucide-react'

export function PreviewPanel({ children }: { children: ReactNode }) {
  const [grid, setGrid] = useState(true)
  const [zoom, setZoom] = useState(100)
  const [expanded, setExpanded] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const handleExpand = () => setExpanded((value) => !value)
  useEffect(() => {
    if (!expanded) return
    // Radix portals must stay above the preview, outside its stacking context.
    const background = document.querySelectorAll<HTMLElement>(
      '.topbar,.shell>aside,.intro,.panels>.control-column,.panels>.code-panel',
    )
    background.forEach((element) => {
      element.inert = true
    })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setExpanded(false)
        trigger.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      background.forEach((element) => {
        element.inert = false
      })
      window.removeEventListener('keydown', onKey)
    }
  }, [expanded])
  const content = (
    <>
      <header className="panel-head">
        <h2>
          <Eye size={18} />
          Preview
        </h2>
        <div className="preview-tools">
          <button
            className="icon-btn"
            title="Toggle dot grid"
            aria-label="Toggle dot grid"
            aria-pressed={grid}
            onClick={() => setGrid(!grid)}
          >
            <Grip size={17} />
          </button>
          <span className="separator" />
          <button
            className="icon-btn"
            aria-label="Zoom out"
            disabled={zoom <= 50}
            onClick={() => setZoom(zoom - 25)}
          >
            <Minus size={15} />
          </button>
          <button
            className="scale"
            title="Reset zoom"
            aria-label="Reset zoom"
            onClick={() => setZoom(100)}
          >
            {zoom}%
          </button>
          <button
            className="icon-btn"
            aria-label="Zoom in"
            disabled={zoom >= 200}
            onClick={() => setZoom(zoom + 25)}
          >
            <Plus size={15} />
          </button>
          <span className="separator" />
          <button
            ref={trigger}
            className="icon-btn"
            aria-label={expanded ? 'Exit full screen' : 'Expand preview'}
            title={expanded ? 'Exit full screen' : 'Expand preview'}
            onClick={handleExpand}
          >
            {expanded ? <Minimize size={16} /> : <Maximize size={16} />}
          </button>
        </div>
      </header>
      <div className={'canvas k-scroll' + (grid ? ' dotted' : '')} data-testid="preview">
        <div className="sample" style={{ zoom: zoom / 100 }}>
          {children}
        </div>
      </div>
    </>
  )

  return (
    <section
      className={'panel preview-panel' + (expanded ? ' full-preview' : '')}
      aria-label="Preview"
    >
      {content}
    </section>
  )
}
