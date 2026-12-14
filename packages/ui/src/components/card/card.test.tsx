import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Card } from './card'

it('composes arbitrary children and allows padding overrides', () => {
  render(
    <Card role="region" variant="muted" className="p-2">
      <h2>Overview</h2>
    </Card>,
  )
  const card = screen.getByRole('region')
  expect(card).toContainElement(screen.getByRole('heading', { name: 'Overview' }))
  expect(card).toHaveClass('bg-muted', 'p-2')
  expect(card).not.toHaveClass('p-6')
})
