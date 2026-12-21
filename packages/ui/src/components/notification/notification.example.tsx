'use client'
import { Button } from '../button/button'
import { useRef } from 'react'
import {
  NotificationProvider,
  useNotifications,
  type NotificationProviderProps,
} from './notification'

type MessageOptions = {
  customContent?: boolean
  dedupeKey?: string
  ariaLabel?: string
  variant?: 'mixed' | 'info' | 'success' | 'warning' | 'error'
  title?: string
  description?: string
}
export function NotificationExample({
  customContent,
  dedupeKey,
  ariaLabel,
  variant,
  title,
  description,
  ...options
}: Omit<NotificationProviderProps, 'children'> & MessageOptions) {
  return (
    <NotificationProvider {...options}>
      <Actions
        customContent={customContent}
        dedupeKey={dedupeKey}
        ariaLabel={ariaLabel}
        variant={variant}
        title={title}
        description={description}
      />
    </NotificationProvider>
  )
}

function Actions({
  customContent,
  dedupeKey,
  ariaLabel,
  variant = 'mixed',
  title = 'Export',
  description = 'Your design tokens are ready to download.',
}: MessageOptions) {
  const { notify, dismiss, visible, pending, clear } = useNotifications()
  const count = useRef(0)
  function send(amount: number) {
    for (let i = 0; i < amount; i++) {
      const n = ++count.current
      const id = notify({
        dedupeKey: dedupeKey || undefined,
        ariaLabel: ariaLabel || undefined,
        content: customContent ? (
          <div>
            <strong>
              {title} #{n}
            </strong>
            <p>{description}</p>
            <Button size="sm" variant="soft" onClick={() => dismiss(id)}>
              Dismiss
            </Button>
          </div>
        ) : undefined,
        title: title + ' #' + n,
        description,
        variant: variant === 'mixed' ? (n % 2 ? 'success' : 'info') : variant,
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
