import { it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { FilePicker } from './file-picker'
const first = new File(['ok'], '字幕.SRT')
const second = new File(['2'], 'other.vtt')
it('keeps File identity, handles cancellation, repeats, removal and clear', () => {
  const change = vi.fn()
  const { container } = render(<FilePicker multiple onValueChange={change} />)
  const pick = (...files: File[]) =>
    fireEvent.change(container.querySelector('input')!, { target: { files } })
  pick(first)
  pick()
  expect(change).toHaveBeenCalledTimes(1)
  pick(first)
  expect(change.mock.calls[1]![0][1]).toBe(first)
  fireEvent.click(screen.getAllByRole('button', { name: /Remove/ })[0]!)
  expect(change).toHaveBeenLastCalledWith([first])
  fireEvent.click(screen.getByText('Clear files'))
  expect(change).toHaveBeenLastCalledWith([])
})
it('filters drops and leaves controlled data to the parent', () => {
  const change = vi.fn(),
    reject = vi.fn()
  const { rerender } = render(
    <FilePicker
      multiple
      mode="replace"
      value={[first]}
      onReject={reject}
      onValueChange={change}
      variant="dropzone"
      maxFiles={1}
      accept=".srt,.vtt"
      maxSize={2}
      validate={(file) => (file === first ? 'Custom' : null)}
    />,
  )
  const drop = () =>
    fireEvent.drop(screen.getByText('or drop here'), {
      dataTransfer: {
        files: [new File([], 'a.exe'), new File(['123'], 'big.srt'), first, second, second],
      },
    })
  drop()
  expect(change).toHaveBeenLastCalledWith([second])
  expect(reject.mock.calls[0]![0].map((r: { reason: string }) => r.reason)).toEqual([
    'type',
    'size',
    'custom',
    'count',
  ])
  expect(screen.getByTitle(first.name)).toBeVisible()
  for (const state of [{ loading: true }, { disabled: true }]) {
    rerender(<FilePicker {...state} onValueChange={change} variant="dropzone" />)
    expect(screen.getByRole('button')).toBeDisabled()
    drop()
  }
  expect(change).toHaveBeenCalledTimes(1)
})
