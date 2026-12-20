import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { Textarea } from './textarea'

it('keeps plain mode native and preserves literal input when rich mode is enabled', async () => {
  const change = vi.fn()
  const { rerender } = render(<Textarea aria-label="Note" onValueChange={change} />)
  const input = screen.getByRole('textbox')
  expect(input.tagName).toBe('TEXTAREA')
  fireEvent.change(input, { target: { value: '<b>Hello</b>' } })
  expect(change).toHaveBeenCalledWith('<b>Hello</b>')
  rerender(<Textarea richText aria-label="Note" />)
  const editor = await screen.findByRole('textbox', { name: 'Note' })
  expect(editor).toHaveTextContent('<b>Hello</b>')
  expect(editor.querySelector('strong')).toBeNull()
})

it('normalizes controlled HTML and keeps the form value in sync without synthetic edits', async () => {
  const change = vi.fn()
  const content = (value: string) => (
    <form aria-label="Comment">
      <Textarea richText name="note" aria-label="Note" value={value} onValueChange={change} />
    </form>
  )
  const { rerender } = render(content('hello'))
  const form = screen.getByRole<HTMLFormElement>('form')
  const editor = await screen.findByRole('textbox', { name: 'Note' })
  await waitFor(() => expect(new FormData(form).get('note')).toBe('<p>hello</p>'))
  rerender(content('<p>Hi <strong>world</strong></p>'))
  expect(editor.querySelector('strong')).toHaveTextContent('world')
  expect(new FormData(form).get('note')).toBe('<p>Hi <strong>world</strong></p>')
  rerender(content(''))
  expect(new FormData(form).get('note')).toBe('')
  expect(change).not.toHaveBeenCalled()
})
