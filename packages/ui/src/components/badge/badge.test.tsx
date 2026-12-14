import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Badge } from './badge'

it('renders the requested status and size', () => {
  render(
    <Badge variant="success" size="md" role="status" className="custom">
      Live
    </Badge>,
  )
  const badge = screen.getByRole('status')
  expect(badge).toHaveTextContent('Live')
  expect(badge).toHaveClass('bg-success-subtle', 'text-base', 'custom')
})
