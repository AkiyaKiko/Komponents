import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Container } from './container'

it('centers a bounded section with optional gutters', () => {
  render(
    <Container size="sm" gutter="none">
      Content
    </Container>,
  )
  expect(screen.getByText('Content')).toHaveClass('mx-auto', 'max-w-160', 'px-0')
})
