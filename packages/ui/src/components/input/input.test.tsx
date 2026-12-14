import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Input } from './input'

import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
it('accepts text, labels and invalid state', async () => {
  const user = userEvent.setup()
  const ref = createRef<HTMLInputElement>()
  render(
    <label>
      Title
      <Input ref={ref} size="lg" aria-invalid />
    </label>,
  )
  const field = screen.getByRole('textbox', { name: 'Title' })
  await user.type(field, 'Komponents')
  expect(ref.current).toBe(field)
  expect(field).toHaveValue('Komponents')
  expect(field).toHaveClass('h-13')
  expect(field).not.toHaveAttribute('size')
  expect(field).toBeInvalid()
})
it('respects native disabled', async () => {
  const user = userEvent.setup()
  render(<Input placeholder="Name" disabled />)
  const input = screen.getByPlaceholderText('Name')
  await user.type(input, 'Ada')
  expect(input).toHaveValue('')
})
