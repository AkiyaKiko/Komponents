'use client'
import { Button } from '../button/button'
import { useRef } from 'react'
import {
  NotificationProvider,
  useNotifications,
  type NotificationProviderProps,
} from './notification'

export function NotificationExample(options: Omit<NotificationProviderProps, 'children'>) {
  return (
    <NotificationProvider {...options}>
      <Actions />
    </NotificationProvider>
  )
}

function Actions() {
  const { notify, visible, pending, clear } = useNotifications()
  const count = useRef(0)
  function send(amount: number) {
    for (let i = 0; i < amount; i++) {
      const n = ++count.current
      notify({
        title: 'Export #' + n,
        description: 'Your design tokens are ready to download.',
        variant: n % 2 ? 'success' : 'info',
      })
    }
  }
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Button size="sm" onClick={() => send(1)}>
          Show notification
        </Button>
        <Button size="sm" variant="outline" onClick={() => send(10)}>
          Queue 10
        </Button>
        <Button size="sm" variant="ghost" onClick={clear} disabled={!visible && !pending}>
          Clear
        </Button>
      </div>
      <p style={{ fontSize: 13, marginTop: 16, opacity: 0.75, fontVariantNumeric: 'tabular-nums' }}>
        {visible} visible · {pending} waiting
      </p>
    </div>
  )
}
