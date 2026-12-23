'use client'
import { CodeBlock } from './code-block'
import type { MotionProps } from '../../lib/motion'

export function CodeBlockExample({
  code = 'const name = "Studio"\\nconsole.log(name)',
  language = 'TypeScript',
  copy = true,
  numbers = true,
  wrap = false,
  ...options
}: MotionProps & {
  code?: string
  language?: string
  copy?: boolean
  numbers?: boolean
  wrap?: boolean
} = {}) {
  return (
    <CodeBlock
      {...options}
      code={code.replaceAll('\\n', '\n')}
      language={language}
      copy={copy}
      numbers={numbers}
      wrap={wrap}
    />
  )
}
