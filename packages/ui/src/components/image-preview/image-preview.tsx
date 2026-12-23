'use client'
import type { ComponentProps, RefObject } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useState, useRef, useLayoutEffect } from 'react'
import { Dialog as Modal } from 'radix-ui'
import { X, ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react'
import { Dialog, DialogTrigger } from '../dialog/dialog.js'
import { Button } from '../button/button.js'
const control =
  'komponents rounded-full bg-black/65 text-[#fff] border-[#fff]/15 hover:bg-black/85 not-disabled:not-aria-disabled:hover:bg-black/85 focus-visible:outline-[#fff] backdrop-blur-[10px]'
type Point = { x: number; y: number }
type ZoomControl = (next: number) => void
const limit = (scale: number) => Math.max(1, Math.min(4, scale))
function Photo({
  src,
  alt,
  control,
  resize,
  dismiss,
}: {
  src: string
  alt: string
  control: RefObject<ZoomControl | null>
  resize?: (scale: number) => void
  dismiss: () => void
}) {
  const [ratio, setRatio] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const photo = useRef<HTMLImageElement>(null)
  useLayoutEffect(() => {
    const node = stage.current!,
      image = photo.current!
    image.style.transform = ''
    resize?.(1)
    if (!resize) return
    const publish = resize
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointers = new Map<number, Point>()
    let x = 0,
      y = 0,
      current = 1,
      target = 1,
      frame = 0,
      last = 0
    let focus = { x: 0, y: 0 }
    const bound = (offset: number, overflow: number) => {
      const max = Math.max(0, overflow / 2)
      return Math.max(-max, Math.min(max, offset))
    }
    function paint() {
      x = bound(x, image.offsetWidth * current - node.clientWidth)
      y = bound(y, image.offsetHeight * current - node.clientHeight)
      image.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + current + ')'
      image.style.cursor = current > 1 ? (pointers.size ? 'grabbing' : 'grab') : 'default'
    }
    // Preserve the image point beneath the cursor or the moving pinch midpoint.
    function apply(next: number, from: Point, to = from) {
      x = to.x + ((x - from.x) * next) / current
      y = to.y + ((y - from.y) * next) / current
      current = next
      paint()
      publish(current)
    }
    function tick(now: number) {
      const portion = 1 - Math.exp(-Math.max(1, now - last) / 52)
      last = now
      const next = current + (target - current) * portion
      if (Math.abs(target - next) < 0.0005) {
        frame = 0
        apply(target, focus)
      } else {
        apply(next, focus)
        frame = requestAnimationFrame(tick)
      }
    }
    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
      target = current
    }
    control.current = (next) => {
      stop()
      apply(limit(next), { x: 0, y: 0 })
      target = current
    }
    function point(e: MouseEvent) {
      const box = node.getBoundingClientRect()
      return { x: e.clientX - box.left - box.width / 2, y: e.clientY - box.top - box.height / 2 }
    }
    function wheel(e: WheelEvent) {
      if (!e.deltaY) return
      e.preventDefault()
      if (pointers.size) return
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? node.clientHeight : 1
      target = limit(target * Math.exp(-e.deltaY * unit * 0.002))
      focus = point(e)
      if (reduced.matches) apply(target, focus)
      else if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    function gesture() {
      const [a, b] = [...pointers.values()]
      if (!a || !b) return { center: a!, distance: 1 }
      return {
        center: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
      }
    }
    function down(e: PointerEvent) {
      if (e.button !== 0 || pointers.size >= 2) return
      stop()
      image.setPointerCapture(e.pointerId)
      pointers.set(e.pointerId, point(e))
      paint()
    }
    function move(e: PointerEvent) {
      if (!pointers.has(e.pointerId)) return
      const before = gesture()
      pointers.set(e.pointerId, point(e))
      const after = gesture()
      target = limit((current * after.distance) / before.distance)
      apply(target, before.center, after.center)
    }
    function release(e: PointerEvent) {
      if (pointers.delete(e.pointerId)) paint()
    }
    const observer = new ResizeObserver(paint)
    observer.observe(node)
    observer.observe(image)
    node.addEventListener('wheel', wheel, { passive: false })
    image.addEventListener('pointerdown', down)
    image.addEventListener('pointermove', move)
    const ends = ['pointerup', 'pointercancel', 'lostpointercapture'] as const
    for (const type of ends) image.addEventListener(type, release)
    return () => {
      stop()
      control.current = null
      observer.disconnect()
      node.removeEventListener('wheel', wheel)
      image.removeEventListener('pointerdown', down)
      image.removeEventListener('pointermove', move)
      for (const type of ends) image.removeEventListener(type, release)
      image.style.cursor = ''
    }
  }, [control, resize])
  return (
    <div
      ref={stage}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss()
      }}
      className="komponents absolute inset-0 flex overflow-hidden overscroll-contain"
    >
      <img
        alt={alt}
        src={src}
        ref={photo}
        draggable={false}
        onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
        className={cn(
          'komponents block shrink-0 m-auto max-w-full max-h-full h-auto object-contain select-none',
          resize && 'touch-none',
        )}
        style={{
          WebkitTouchCallout: 'none',
          width: ratio ? 'min(100%, ' + ratio * 100 + 'dvh)' : undefined,
        }}
      />
    </div>
  )
}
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
  const controlZoom = useRef<ZoomControl | null>(null)
  const [open, show] = useState(false)
  const count = images.length,
    i = Math.max(0, Math.min(count - 1, Math.floor(index)))
  const image = images[i]
  if (!image) return null
  function step(n: number) {
    set(loop ? (i + n + count) % count : Math.max(0, Math.min(count - 1, i + n)))
    resize(1)
  }
  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        show(v)
        resize(1)
      }}
    >
      <DialogTrigger
        {...motionProps(motion)}
        className={cn('komponents p-0 overflow-hidden h-auto max-w-full', className)}
      >
        <img className="komponents block w-64 h-40 object-cover" src={image.src} alt={image.alt} />
      </DialogTrigger>
      <Modal.Portal>
        <Modal.Overlay
          {...motionProps({ motion: !!motion.motion, motionDuration: motion.motionDuration }, true)}
          className="komponents fixed inset-0 z-50 bg-black/90"
        />
        <Modal.Content
          {...motionProps(motion, true)}
          aria-describedby={undefined}
          className="komponents fixed inset-0 z-50 overflow-hidden text-[#fff] font-sans outline-none"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
              e.preventDefault()
              step(e.key === 'ArrowLeft' ? -1 : 1)
            }
          }}
        >
          <Photo
            dismiss={() => show(false)}
            key={image.src + i}
            src={image.src}
            alt={image.alt}
            control={controlZoom}
            resize={zoom ? resize : undefined}
          />
          <Modal.Title
            aria-live="polite"
            className="komponents pointer-events-none absolute inset-x-0 top-0 m-0 bg-linear-to-b from-black/60 to-transparent px-16 pb-8 pt-[calc(1.5rem+env(safe-area-inset-top))] text-center truncate text-sm font-medium"
          >
            {image.alt}{' '}
            {count > 1 && (
              <span className="komponents ml-2 tabular-nums text-[#fff]/75">
                {i + 1} / {count}
              </span>
            )}
          </Modal.Title>
          <Modal.Close asChild>
            <Button
              type="button"
              aria-label="Close"
              size="icon"
              className={cn(
                control,
                'absolute top-[calc(0.75rem+env(safe-area-inset-top))] right-[calc(0.75rem+env(safe-area-inset-right))]',
              )}
            >
              <X size={22} />
            </Button>
          </Modal.Close>
          {count > 1 && (
            <>
              <Button
                type="button"
                size="icon"
                className={cn(
                  control,
                  'absolute top-1/2 -translate-y-1/2 left-[calc(0.75rem+env(safe-area-inset-left))]',
                )}
                aria-label="Previous"
                disabled={!loop && !i}
                onClick={() => step(-1)}
              >
                <ChevronLeft size={26} />
              </Button>
              <Button
                type="button"
                size="icon"
                className={cn(
                  control,
                  'absolute top-1/2 -translate-y-1/2 right-[calc(0.75rem+env(safe-area-inset-right))]',
                )}
                aria-label="Next"
                disabled={!loop && i === count - 1}
                onClick={() => step(1)}
              >
                <ChevronRight size={26} />
              </Button>
            </>
          )}
          {zoom && (
            <div className="komponents absolute left-1/2 -translate-x-1/2 bottom-[calc(1rem+env(safe-area-inset-bottom))] flex items-center rounded-full bg-black/65 backdrop-blur-[10px]">
              <Button
                type="button"
                className={cn(control, 'bg-transparent border-transparent')}
                size="icon"
                aria-label="Zoom out"
                disabled={scale <= 1}
                onClick={() => controlZoom.current?.(Math.max(1, scale - 0.5))}
              >
                <Minus size={18} />
              </Button>
              <Button
                type="button"
                className={cn(control, 'bg-transparent border-transparent tabular-nums')}
                size="sm"
                aria-label="Reset zoom"
                onClick={() => controlZoom.current?.(1)}
              >
                {Math.round(scale * 100)}%
              </Button>
              <Button
                type="button"
                className={cn(control, 'bg-transparent border-transparent')}
                size="icon"
                aria-label="Zoom in"
                disabled={scale >= 4}
                onClick={() => controlZoom.current?.(Math.min(4, scale + 0.5))}
              >
                <Plus size={18} />
              </Button>
            </div>
          )}
        </Modal.Content>
      </Modal.Portal>
    </Dialog>
  )
}
