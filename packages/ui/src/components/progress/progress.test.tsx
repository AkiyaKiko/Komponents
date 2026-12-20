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
  expect(bar.querySelector('[data-k-fill]')).toHaveStyle({ width: expected * 20 + '%' })
})

it.each([
  [0, 0],
  [90, 90],
  [180, 180],
  [240, 240],
  [360, 360],
  [450, 90],
  [-120, 240],
  [720, 360],
  [-720, 360],
  [361.5, 1.5],
])('wraps a %s degree sweep to %s', (angle, expected) => {
  render(<Progress shape="gauge" value={25} angle={angle} radius={80} />)
  const bar = screen.getByRole('progressbar')
  expect(bar).toHaveStyle({ width: '160px' })
  expect(bar.querySelector('svg')).toHaveAttribute('data-angle', String(expected))
  expect(bar.querySelector('[data-k-arc]')).toHaveAttribute('opacity', expected ? '1' : '0')
})

it('reverses the path for counterclockwise arcs and draws complete turns with two arcs', () => {
  const { rerender } = render(<Progress shape="gauge" radius={50} angle={180} value={75} />)
  const path = () => screen.getByRole('progressbar').querySelector('[data-k-arc]')
  expect(path()).toHaveAttribute('d', 'M4 50 A46 46 0 0 1 96 50')
  rerender(
    <Progress shape="gauge" radius={50} angle={180} direction="counterclockwise" value={75} />,
  )
  expect(path()).toHaveAttribute('d', 'M96 50 A46 46 0 0 0 4 50')
  rerender(
    <Progress shape="gauge" radius={50} angle={360} direction="counterclockwise" value={75} />,
  )
  expect(path()?.getAttribute('d')).toContain('0 1 0 0 92')
})

it('holds the stroke width constant as the gauge grows', () => {
  const { rerender } = render(
    <Progress shape="gauge" value={20} radius={100} thickness={14} angle={90} />,
  )
  const svg = () => screen.getByRole('progressbar').querySelector('svg')
  expect(svg()).toHaveAttribute('stroke-width', '7')
  rerender(<Progress shape="gauge" value={20} radius={50} thickness={14} angle={90} />)
  expect(svg()).toHaveAttribute('stroke-width', '14')
})
