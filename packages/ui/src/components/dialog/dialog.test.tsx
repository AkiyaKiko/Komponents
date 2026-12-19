import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { Dialog, DialogTrigger } from './dialog'
import { Button } from '../button/button'
it('respects child button variants when using asChild', () => {
  render(
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open</Button>
      </DialogTrigger>
    </Dialog>,
  )
  const trigger = screen.getByRole('button', { name: 'Open' })
  expect(trigger).toHaveClass('bg-primary')
  expect(trigger).not.toHaveClass('bg-card')
  expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
})
