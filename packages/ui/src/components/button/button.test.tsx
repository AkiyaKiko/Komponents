import { Card } from '../card/card'
import { Input } from '../input/input'
import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button } from './button'

import { createRef } from 'react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'

it('supports keyboard activation without submitting a form by default', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  const ref = createRef<HTMLButtonElement>()
  render(
    <Button variant="outline" size="sm" ref={ref} onClick={onClick}>
      Save
    </Button>,
  )
  const button = screen.getByRole('button', { name: 'Save' })
  expect(ref.current).toBe(button)
  expect(button).toHaveAttribute('type', 'button')
  expect(button).toHaveClass('h-9', 'border-field-border')
  await user.tab()
  expect(button).toHaveFocus()
  await user.keyboard('{Enter}')
  expect(onClick).toHaveBeenCalledOnce()
})
it('prevents repeated clicks while disabled or loading', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  const { rerender } = render(
    <Button disabled onClick={onClick}>
      Save
    </Button>,
  )
  await user.click(screen.getByRole('button'))
  rerender(
    <Button loading onClick={onClick}>
      Save
    </Button>,
  )
  const button = screen.getByRole('button', { name: 'Save' })
  expect(button).toBeDisabled()
  expect(button).toHaveAttribute('aria-busy', 'true')
  await user.click(button)
  expect(onClick).not.toHaveBeenCalled()
})
it('merges utility conflicts and passes native attributes through', () => {
  render(<Button type="submit" aria-label="Send" className="px-2 custom" size="md" />)
  const button = screen.getByRole('button', { name: 'Send' })
  expect(button).toHaveAttribute('type', 'submit')
  expect(button).toHaveClass('px-2', 'custom')
  expect(button).not.toHaveClass('px-5')
})

it('preserves a router-style child ref and suppresses disabled and loading navigation', async () => {
  const user = userEvent.setup(),
    navigate = vi.fn(),
    click = vi.fn()
  const ref = createRef<HTMLAnchorElement>()
  function Link({ to, ...props }: React.ComponentPropsWithRef<'a'> & { to: string }) {
    return <a href={to} {...props} />
  }
  const action = (locked = false, busy = false) => (
    <Button asChild disabled={locked} loading={busy} onClick={click} clickEffect="ripple">
      <Link ref={ref} to="#home" onClick={navigate}>
        Home
      </Link>
    </Button>
  )
  const { rerender } = render(action())
  const link = screen.getByRole('link')
  expect(ref.current).toBe(link)
  await user.tab()
  await user.keyboard('{Enter}')
  rerender(action(true))
  await user.click(link)
  rerender(action(false, true))
  await user.click(link)
  expect(link).toHaveAttribute('aria-disabled', 'true')
  expect(navigate).toHaveBeenCalledOnce()
  expect(click).toHaveBeenCalledOnce()
})

it('supports an entry form with keyboard submit and a separate secondary action', async () => {
  const user = userEvent.setup(),
    submit = vi.fn()
  render(
    <Card>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
      >
        <Input name="room" aria-label="Room" />
        <Button type="submit">Join</Button>
        <Button variant="ghost">Cancel</Button>
      </form>
    </Card>,
  )
  await user.type(screen.getByLabelText('Room'), 'demo{Enter}')
  await user.click(screen.getByText('Cancel'))
  expect(submit).toHaveBeenCalledOnce()
})

it('keeps a slotted native action from submitting a form unless requested', async () => {
  const user = userEvent.setup()
  const submit = vi.fn()
  render(
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
    >
      <Button asChild>
        <button>Stay</button>
      </Button>
      <Button asChild>
        <button type="submit">Send</button>
      </Button>
    </form>,
  )
  await user.click(screen.getByRole('button', { name: 'Stay' }))
  expect(submit).not.toHaveBeenCalled()
  await user.click(screen.getByRole('button', { name: 'Send' }))
  expect(submit).toHaveBeenCalledOnce()
})
