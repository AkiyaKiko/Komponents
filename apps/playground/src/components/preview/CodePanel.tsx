import { useEffect, useState } from 'react'
import { Check, CodeXml, Copy } from 'lucide-react'

function highlight(line: string) {
  const tokens = line.split(
    /("(?:\\.|[^"\\])*"|\bimport\b|\bfrom\b|<\/?[\w]+|[\w-]+(?==)|\b\d+\b)/g,
  )
  return tokens.map((token, i) => {
    if (i % 2 === 0) return token
    const kind = token.startsWith('"')
      ? 'string'
      : token.startsWith('<')
        ? 'tag'
        : token === 'import' || token === 'from'
          ? 'keyword'
          : /^\d+$/.test(token)
            ? 'number'
            : 'attribute'
    return (
      <span key={i} className={'syntax-' + kind}>
        {token}
      </span>
    )
  })
}

function CopyButton({ code }: { code: string }) {
  const [state, setState] = useState<'Copy' | 'Copied' | 'Select to copy'>('Copy')
  useEffect(() => {
    if (state === 'Copy') return
    const timer = setTimeout(() => setState('Copy'), 2000)
    return () => clearTimeout(timer)
  }, [state])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setState('Copied')
    } catch {
      setState('Select to copy')
    }
  }
  return (
    <button className="text-btn copy" onClick={copy} aria-live="polite">
      {state === 'Copied' ? <Check size={15} /> : <Copy size={15} />}
      {state}
    </button>
  )
}

export function CodePanel({
  code,
  title = 'Usage',
  language = 'TSX',
}: {
  code: string
  title?: string
  language?: string
}) {
  return (
    <section className="panel code-panel" aria-label={title}>
      <header className="panel-head">
        <h2>
          <CodeXml size={18} />
          {title}
        </h2>
        <div className="code-tools">
          <span>{language}</span>
          <span className="separator" />
          <CopyButton code={code} key={code} />
        </div>
      </header>
      <pre className="k-scroll" tabIndex={0}>
        <code>
          {code.split('\n').map((line, i) => (
            <span className="line" key={i}>
              {highlight(line)}
              {'\n'}
            </span>
          ))}
        </code>
      </pre>
    </section>
  )
}
