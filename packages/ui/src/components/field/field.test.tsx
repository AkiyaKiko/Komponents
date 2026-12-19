import { render, screen } from '@testing-library/react'
import { it, expect } from 'vitest'
import { Field } from './field'

it('links its generated id to the label and prefers errors over help text', () => {
  const { rerender } = render(<Field label="Email" hint="Use your work address" />)
  const input = screen.getByRole('textbox', { name: 'Email' })
  expect(input).toHaveAccessibleDescription('Use your work address')
  rerender(<Field label="Email" hint="Use your work address" error="Invalid email" />)
  expect(input).toBeInvalid()
  expect(input).toHaveAccessibleDescription('Invalid email')
})
