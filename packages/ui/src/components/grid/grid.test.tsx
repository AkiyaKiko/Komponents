import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Grid } from './grid'

it('uses the requested column count and spacing', () => {
  render(
    <Grid role="group" columns={3} gap="lg">
      <span>A</span>
      <span>B</span>
    </Grid>,
  )
  const grid = screen.getByRole('group')
  expect(grid).toHaveClass('grid', 'grid-cols-3', 'gap-6')
  expect(grid.children).toHaveLength(2)
})
