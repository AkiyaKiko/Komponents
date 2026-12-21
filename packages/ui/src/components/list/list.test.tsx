import { it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { List, ListItem } from './list'
it('keeps trailing actions separate from the main target', async () => {
  const user = userEvent.setup(),
    open = vi.fn(),
    mute = vi.fn()
  render(
    <List ordered motion stagger>
      <ListItem title="Name" onClick={open} trailing={<button onClick={mute}>Mute</button>} />
      <ListItem title="Disabled" disabled href="#test" />
      <ListItem title="Offline" />
    </List>,
  )
  expect(screen.getByRole('list').tagName).toBe('OL')
  expect(screen.queryByRole('link')).toBeNull()
  expect(screen.getAllByRole('listitem')[1]).toHaveAttribute('data-k-step')
  await user.tab()
  await user.keyboard('{Enter}')
  await user.tab()
  await user.keyboard(' ')
  expect(open).toHaveBeenCalledOnce()
  expect(mute).toHaveBeenCalledOnce()
})
