import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { DescriptionItem, DescriptionList } from './description-list'
it('preserves zero, false and a custom blank value', () => {
  render(
    <DescriptionList placeholder="Missing">
      <DescriptionItem label="Count">{0}</DescriptionItem>
      <DescriptionItem label="Live">{false}</DescriptionItem>
      <DescriptionItem label="File">{null}</DescriptionItem>
    </DescriptionList>,
  )
  expect(screen.getAllByRole('definition').map((e) => e.textContent)).toEqual([
    '0',
    'false',
    'Missing',
  ])
  expect(screen.getAllByRole('term')).toHaveLength(3)
})
