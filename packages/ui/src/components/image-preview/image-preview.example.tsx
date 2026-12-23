'use client'
import { ImagePreview } from './image-preview'
import type { MotionProps } from '../../lib/motion'

export function ImagePreviewExample({
  zoom = true,
  loop = true,
  start = 0,
  caption = 'Coast',
  ...options
}: MotionProps & { zoom?: boolean; loop?: boolean; start?: number; caption?: string } = {}) {
  return (
    <ImagePreview
      {...options}
      key={start}
      images={[
        {
          src: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-HD.jpg',
          alt: caption,
        },
        {
          src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000',
          alt: 'Mountain lake',
        },
      ]}
      zoom={zoom}
      loop={loop}
      start={start}
    />
  )
}
