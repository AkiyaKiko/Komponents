import { createRef } from 'react'
import { expect, it, vi, afterEach } from 'vitest'
import { render } from '@testing-library/react'
import { ScrollArea } from './scroll-area'
afterEach(() => {
  vi.unstubAllGlobals()
})
it('forwards both viewport refs to the scrollable element and clears them on unmount', () => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  const ref = createRef<HTMLDivElement>()
  const viewportRef = createRef<HTMLDivElement>()
  const { unmount } = render(
    <ScrollArea ref={ref} viewportRef={viewportRef}>
      Scrollable
    </ScrollArea>,
  )
  expect(ref.current).toHaveAttribute('data-radix-scroll-area-viewport')
  expect(ref.current).toBe(viewportRef.current)
  unmount()
  expect(ref.current).toBeNull()
  expect(viewportRef.current).toBeNull()
})
