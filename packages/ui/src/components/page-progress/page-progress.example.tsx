'use client'
import { useState } from 'react'
import { PageProgress } from './page-progress'
import type { PageProgressProps } from './page-progress'
export function PageProgressExample(options: Omit<PageProgressProps, 'active'> = {}) {
  const [loading, setLoading] = useState(false)
  return (
    <div style={{ textAlign: 'center' }}>
      <PageProgress {...options} active={loading} />
      <button
        type="button"
        style={{
          border: 0,
          borderRadius: 8,
          padding: '11px 18px',
          background: 'var(--komponents-primary,#5d61b5)',
          color: 'var(--komponents-primary-foreground,white)',
          cursor: 'pointer',
        }}
        onClick={() => setLoading((v) => !v)}
      >
        {loading ? 'Finish navigation' : 'Start navigation'}
      </button>
      <p style={{ fontSize: 13, opacity: 0.75, marginTop: 14 }}>Watch the top edge of the page.</p>
    </div>
  )
}
