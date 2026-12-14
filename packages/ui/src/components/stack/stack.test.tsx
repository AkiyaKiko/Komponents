import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Stack } from './stack'

it('arranges children on the chosen axis', () => {
  render(
    <Stack direction="horizontal" gap="sm" align="center">
      Row
    </Stack>,
  )
  expect(screen.getByText('Row')).toHaveClass('flex', 'flex-row', 'gap-2', 'items-center')
})
