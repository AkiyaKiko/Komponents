import { render, screen } from '@testing-library/react'
import { it, expect } from 'vitest'
import { Progress } from './progress'
it.each([
  [-1, 0],
  [3, 3],
  [90, 5],
])('clamps a value of %i to the specified range', (value, expected) => {
  render(<Progress value={value} max={5} aria-label="Upload" />)
  const bar = screen.getByRole('progressbar', { name: 'Upload' })
  expect(bar).toHaveAttribute('aria-valuenow', String(expected))
  expect(bar.firstChild).toHaveStyle({ width: expected * 20 + '%' })
})
