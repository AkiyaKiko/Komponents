import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button } from './button'

import { createRef } from 'react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'

it('supports keyboard activation without submitting a form by default', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  const ref = createRef<HTMLButtonElement>()
  render(
    <Button variant="outline" size="sm" ref={ref} onClick={onClick}>
      Save
    </Button>,
  )
  const button = screen.getByRole('button', { name: 'Save' })
  expect(ref.current).toBe(button)
  expect(button).toHaveAttribute('type', 'button')
  expect(button).toHaveClass('h-9', 'border-field-border')
  await user.tab()
  expect(button).toHaveFocus()
  await user.keyboard('{Enter}')
  expect(onClick).toHaveBeenCalledOnce()
})
it('prevents repeated clicks while disabled or loading', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  const { rerender } = render(
    <Button disabled onClick={onClick}>
      Save
    </Button>,
  )
  await user.click(screen.getByRole('button'))
  rerender(
    <Button loading onClick={onClick}>
      Save
    </Button>,
  )
  const button = screen.getByRole('button', { name: 'Save' })
  expect(button).toBeDisabled()
  expect(button).toHaveAttribute('aria-busy', 'true')
  await user.click(button)
  expect(onClick).not.toHaveBeenCalled()
})
it('merges utility conflicts and passes native attributes through', () => {
  render(<Button type="submit" aria-label="Send" className="px-2 custom" size="md" />)
  const button = screen.getByRole('button', { name: 'Send' })
  expect(button).toHaveAttribute('type', 'submit')
  expect(button).toHaveClass('px-2', 'custom')
  expect(button).not.toHaveClass('px-5')
})
