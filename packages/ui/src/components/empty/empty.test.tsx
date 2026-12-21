import { it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Empty } from './empty'
import { Button } from '../button/button'
it('uses the provided action only', async () => {
  const user = userEvent.setup(),
    open = vi.fn()
  const { rerender } = render(<Empty title="No logs" size="compact" />)
  expect(screen.queryByRole('button')).toBeNull()
  rerender(<Empty title="No files" action={<Button onClick={open}>Select</Button>} />)
  await user.tab()
  await user.keyboard('{Enter}')
  expect(open).toHaveBeenCalledOnce()
})
