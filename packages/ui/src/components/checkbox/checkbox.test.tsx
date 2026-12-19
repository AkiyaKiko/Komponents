import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, vi, afterEach } from 'vitest'
import { Checkbox } from './checkbox'
afterEach(() => {
  vi.unstubAllGlobals()
})
it('submits the selected value and skips disabled controls', async () => {
  // jsdom has no layout engine. Radix observes the size of the submitted input.
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  const user = userEvent.setup()
  render(
    <form aria-label="Choices">
      <Checkbox name="notify" value="yes" aria-label="Notifications" />
      <Checkbox name="blocked" aria-label="Disabled" disabled />
    </form>,
  )
  await user.tab()
  await user.keyboard(' ')
  expect(screen.getByRole('checkbox', { name: 'Notifications' })).toBeChecked()
  expect(Array.from(new FormData(screen.getByRole<HTMLFormElement>('form')).entries())).toEqual([
    ['notify', 'yes'],
  ])
})
