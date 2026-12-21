import { afterEach, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { useEffect } from 'react'
import { NotificationProvider, useNotifications } from './notification'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
it('keeps subscriptions stable, replaces keyed custom content and cleans up timers', () => {
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  const subscribe = vi.fn()
  function Consumer() {
    const { notify, dismiss } = useNotifications()
    useEffect(() => {
      subscribe(notify, dismiss)
    }, [notify, dismiss])
    return null
  }
  const { unmount } = render(
    <NotificationProvider showProgress={false} closable={false}>
      <Consumer />
    </NotificationProvider>,
  )
  const [notify, dismiss] = subscribe.mock.calls[0]!
  act(() => notify({ title: 'First', dedupeKey: 'sync', duration: 0 }))
  act(() =>
    notify({ ariaLabel: 'Sync', content: <strong>Latest</strong>, dedupeKey: 'sync', duration: 0 }),
  )
  expect(screen.queryByText('First')).toBeNull()
  expect(screen.getByRole('group', { name: 'Sync' })).toHaveTextContent('Latest')
  expect(screen.queryByRole('button')).toBeNull()
  act(() => vi.advanceTimersByTime(6000))
  expect(screen.getByText('Latest')).toBeVisible()
  act(() => dismiss(2))
  expect(screen.queryByText('Latest')).toBeNull()
  act(() => notify('Timed'))
  expect(vi.getTimerCount()).toBeGreaterThan(0)
  expect(subscribe).toHaveBeenCalledOnce()
  unmount()
  expect(vi.getTimerCount()).toBe(0)
})
