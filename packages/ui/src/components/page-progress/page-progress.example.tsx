'use client'
import { Button } from '../button/button'
import { useState } from 'react'
import { PageProgress } from './page-progress'
import type { PageProgressProps } from './page-progress'
export function PageProgressExample(options: Omit<PageProgressProps, 'active'> = {}) {
  const [loading, setLoading] = useState(false)
  return (
    <div style={{ textAlign: 'center' }}>
      <PageProgress {...options} active={loading} />
      <Button onClick={() => setLoading((v) => !v)}>
        {loading ? 'Finish navigation' : 'Start navigation'}
      </Button>
      <p style={{ fontSize: 13, opacity: 0.75, marginTop: 14 }}>Watch the top edge of the page.</p>
    </div>
  )
}
