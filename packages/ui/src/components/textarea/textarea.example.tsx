'use client'
import { useState } from 'react'
import { Textarea } from './textarea'
import type { TextareaProps } from './textarea'
export function TextareaExample({
  showOutput = false,
  ...options
}: TextareaProps & { showOutput?: boolean } = {}) {
  const [output, setOutput] = useState('')
  return (
    <div style={{ width: '100%', minWidth: 0 }}>
      <Textarea {...options} aria-label="Notes" onValueChange={setOutput} />
      {showOutput && <output style={{ overflowWrap: 'anywhere' }}>{output}</output>}
    </div>
  )
}
