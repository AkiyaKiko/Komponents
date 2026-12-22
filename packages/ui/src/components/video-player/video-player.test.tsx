import { createRef } from 'react'
import { expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { VideoPlayer } from './video-player'

it('forwards the media ref and native events, handles errors, and switches to native controls in place', () => {
  const ref = createRef<HTMLVideoElement>()
  const onTimeUpdate = vi.fn()
  const view = render(
    <VideoPlayer ref={ref} src="movie.mp4" defaultVolume={2} onTimeUpdate={onTimeUpdate} />,
  )
  const video = ref.current!
  expect(video.volume).toBe(1)
  Object.defineProperties(video, { currentTime: { value: 3661 }, duration: { value: 7200 } })
  fireEvent.timeUpdate(video)
  expect(onTimeUpdate).toHaveBeenCalledOnce()
  expect(screen.getByRole('slider', { name: 'Seek' })).toHaveAttribute('aria-valuetext', '1:01:01')
  Object.defineProperty(video, 'error', { value: { code: 4 } })
  fireEvent.error(video)
  expect(screen.getByRole('alert')).toHaveTextContent('Video unavailable')
  expect(screen.getByRole('button', { name: 'Retry' })).toBeEnabled()
  view.rerender(<VideoPlayer ref={ref} src="movie.mp4" controls="native" />)
  expect(ref.current).toBe(video)
  expect(video.controls).toBe(true)
  expect(screen.queryByRole('slider', { name: 'Seek' })).toBeNull()
  view.unmount()
  expect(ref.current).toBeNull()
})
