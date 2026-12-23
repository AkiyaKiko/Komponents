'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '../dialog/dialog.js'
import { Button } from '../button/button.js'
export type ImagePreviewProps = MotionProps &
  Pick<ComponentProps<'div'>, 'className'> & {
    images: { src: string; alt: string }[]
    zoom?: boolean
    loop?: boolean
    start?: number
  }
export function ImagePreview({
  images,
  zoom = true,
  loop,
  start = 0,
  className,
  ...motion
}: ImagePreviewProps) {
  const [index, set] = useState(start),
    [scale, resize] = useState(1)
  const count = images.length,
    i = Math.max(0, Math.min(count - 1, Math.floor(index)))
  const image = images[i]
  if (!image) return null
  function step(n: number) {
    set(loop ? (i + n + count) % count : Math.max(0, Math.min(count - 1, i + n)))
    resize(1)
  }
  return (
    <Dialog onOpenChange={() => resize(1)}>
      <DialogTrigger
        {...motionProps(motion)}
        className={cn('komponents p-0 overflow-hidden h-auto max-w-full', className)}
      >
        <img className="komponents block w-64 h-40 object-cover" src={image.src} alt={image.alt} />
      </DialogTrigger>
      <DialogContent
        {...motion}
        aria-describedby={undefined}
        className="w-[min(90vw,52rem)] grid-cols-[minmax(0,1fr)]"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
      >
        <DialogTitle>
          {image.alt} · {i + 1}/{count}
        </DialogTitle>
        <div className="komponents k-scroll overflow-auto max-h-[55vh]">
          <img
            alt={image.alt}
            src={image.src}
            style={{ width: (zoom ? scale : 1) * 100 + '%', maxWidth: 'none', display: 'block' }}
          />
        </div>
        <div className="komponents flex flex-wrap gap-2 justify-center">
          <Button size="sm" disabled={!loop && !i} onClick={() => step(-1)}>
            Previous
          </Button>
          {zoom && (
            <>
              <Button
                size="sm"
                variant="soft"
                aria-label="Zoom out"
                disabled={scale <= 1}
                onClick={() => resize(scale - 0.5)}
              >
                −
              </Button>
              <Button size="sm" variant="soft" onClick={() => resize(1)}>
                {scale * 100}%
              </Button>
              <Button
                size="sm"
                variant="soft"
                aria-label="Zoom in"
                disabled={scale >= 4}
                onClick={() => resize(scale + 0.5)}
              >
                +
              </Button>
            </>
          )}
          <Button size="sm" disabled={!loop && i === count - 1} onClick={() => step(1)}>
            Next
          </Button>
        </div>
        <DialogClose>Close</DialogClose>
      </DialogContent>
    </Dialog>
  )
}
