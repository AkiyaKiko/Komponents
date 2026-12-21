'use client'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn.js'
import { durationMs, motionProps, type MotionProps, type StaggerProps } from '../../lib/motion.js'

export type NotificationPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
const colors = {
  info: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-destructive',
}
export type NotificationMessage = {
  title?: ReactNode
  description?: ReactNode
  content?: ReactNode
  ariaLabel?: string
  /** Replace a previous queued or visible message with this key. */
  dedupeKey?: string
  variant?: keyof typeof colors
  /** Milliseconds. Zero keeps this message until dismissed. */
  duration?: number
}
type AnimationOptions = Omit<MotionProps, 'motionVisible'>
export interface NotificationProviderProps extends AnimationOptions, StaggerProps {
  children: ReactNode
  position?: NotificationPosition
  duration?: number
  maxVisible?: number
  order?: 'oldest-first' | 'newest-first'
  overflow?: 'queue' | 'discard-oldest'
  width?: number | string
  viewportClassName?: string
  showProgress?: boolean
  closable?: boolean
  pauseOnHover?: boolean
  className?: string
}
interface Item extends NotificationMessage {
  id: number
  duration: number
  clock: { remaining: number }
  closing?: boolean
}
interface Notifications {
  notify: (message: NotificationMessage | string) => number
  dismiss: (id: number) => void
  clear: () => void
  visible: number
  pending: number
}
const Context = createContext<Notifications | null>(null)
export function useNotifications() {
  const value = useContext(Context)
  if (!value) throw Error('useNotifications requires a NotificationProvider')
  return value
}

const gap = 12
const minHeight = 72
function time(value: number) {
  return Number.isFinite(value) ? Math.min(2147483647, Math.max(0, value)) : 5000
}

export function NotificationProvider({
  children,
  position = 'top-right',
  duration = 5000,
  maxVisible,
  order = 'oldest-first',
  overflow = 'queue',
  width = 360,
  viewportClassName,
  showProgress = true,
  closable = true,
  stagger,
  pauseOnHover = true,
  className,
  ...animation
}: NotificationProviderProps) {
  const marker = useRef<HTMLSpanElement>(null)
  const sequence = useRef(0)
  const stack = useRef<HTMLDivElement>(null)
  const [queue, setQueue] = useState<Item[]>([])
  const [height, setHeight] = useState(0)
  const [fitting, setFitting] = useState<number[]>([])
  const limit = maxVisible && maxVisible > 0 ? Math.max(1, Math.floor(maxVisible)) : Infinity
  const discard = overflow === 'discard-oldest'
  const notify = useCallback(
    (message: NotificationMessage | string) => {
      const data = typeof message === 'string' ? { title: message } : message
      const ms = time(data.duration ?? duration)
      const item = { ...data, id: ++sequence.current, duration: ms, clock: { remaining: ms } }
      setQueue((prev) => {
        const rest =
          data.dedupeKey === undefined ? prev : prev.filter((v) => v.dedupeKey !== data.dedupeKey)
        const next = [...rest, item]
        return discard ? next.slice(-limit) : next
      })
      return item.id
    },
    [duration, discard, limit],
  )
  const remove = useCallback(
    (id: number) => setQueue((prev) => prev.filter((item) => item.id !== id)),
    [],
  )
  const dismiss = useCallback((id: number) => {
    setQueue((prev) => prev.map((item) => (item.id === id ? { ...item, closing: true } : item)))
  }, [])
  const clear = useCallback(() => setQueue([]), [])

  // Only mount the candidates that could fit, even for a very large burst.
  const capacity = Math.max(1, Math.floor((height + gap) / (minHeight + gap)))
  const candidates = useMemo(() => {
    const count = Math.min(limit, capacity)
    return discard ? queue.slice(-count).reverse() : queue.slice(0, count)
  }, [queue, limit, capacity, discard])
  // Portals outside a themed application root still inherit its nearest theme.
  const active = queue.length > 0
  useLayoutEffect(() => {
    const target = stack.current
    const anchor = marker.current
    if (!target || !anchor) return
    const sync = () => {
      const scope = anchor.closest('.dark,.komponents-dark,.komponents-light')
      const dark = !!scope?.matches('.dark,.komponents-dark')
      target.classList.toggle('komponents-dark', dark)
      target.classList.toggle('dark', dark)
      target.classList.toggle('komponents-light', !!scope?.matches('.komponents-light'))
    }
    const observer = new MutationObserver(sync)
    for (let parent = anchor.parentElement; parent; parent = parent.parentElement)
      observer.observe(parent, { attributes: true, attributeFilter: ['class'] })
    sync()
    return () => observer.disconnect()
  }, [active, viewportClassName])
  useLayoutEffect(() => {
    const node = stack.current
    if (!node) {
      setFitting((prev) => (prev.length ? [] : prev))
      return
    }
    function measure() {
      if (!node) return
      const available = node.clientHeight
      setHeight(available)
      let used = 0
      const ids: number[] = []
      const rows = Array.from(node.children)
      if ((order === 'newest-first') !== discard) rows.reverse()
      for (const element of rows) {
        if (!(element instanceof HTMLElement)) continue
        const actual = element.offsetHeight
        if (ids.length && used + actual > available) break
        ids.push(Number(element.getAttribute('data-notice')))
        used += actual + gap
      }
      // Wait for the first real measurement before trimming the backlog.
      if (
        discard &&
        available > 0 &&
        available === height &&
        ids.length &&
        queue.length > ids.length
      ) {
        const oldest = ids[ids.length - 1]!
        setQueue((prev) => prev.filter((row) => row.id >= oldest))
      }
      setFitting((prev) =>
        prev.length === ids.length && ids.every((id, i) => id === prev[i]) ? prev : ids,
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    for (const child of node.children) observer.observe(child)
    return () => observer.disconnect()
  }, [candidates, discard, height, queue.length, order])
  // Reveal a burst one row at a time. Waiting rows stay measured but never start their clocks.
  const [slots, setSlots] = useState(1)
  const interval = animation.motion && stagger ? (stagger === true ? 70 : durationMs(stagger)) : 0
  useLayoutEffect(() => {
    if (
      !interval ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      slots > fitting.length
    ) {
      setSlots(Math.max(1, fitting.length))
      return
    }
    if (slots === fitting.length) return
    const timer = setTimeout(() => setSlots((n) => n + 1), interval)
    return () => clearTimeout(timer)
  }, [interval, slots, fitting.length])
  const shown = useMemo(
    () => (interval ? fitting.slice(0, slots) : fitting),
    [interval, fitting, slots],
  )
  // A programmatic dismissal of a waiting message must not occupy a slot.
  useEffect(() => {
    if (queue.some((item) => item.closing && !shown.includes(item.id))) {
      setQueue((prev) => prev.filter((item) => !item.closing || shown.includes(item.id)))
    }
  }, [queue, shown])
  const value = useMemo(
    () => ({
      notify,
      dismiss,
      clear,
      visible: shown.length,
      pending: Math.max(0, queue.length - shown.length),
    }),
    [notify, dismiss, clear, shown, queue.length],
  )
  const top = position.startsWith('top')
  const right = position.endsWith('right')
  return (
    <Context.Provider value={value}>
      {children}
      <span hidden ref={marker} />
      {queue.length > 0 &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={stack}
            data-notification-stack={position}
            role="region"
            aria-label="Notifications"
            aria-live="polite"
            aria-relevant="additions text"
            className={cn('komponents fixed pointer-events-none flex font-sans', viewportClassName)}
            style={{
              zIndex: 1000,
              top: 'max(16px, env(safe-area-inset-top))',
              bottom: 'max(16px, env(safe-area-inset-bottom))',
              [right ? 'right' : 'left']: '16px',
              width,
              maxWidth: 'calc(100vw - 32px)',
              flexDirection: top ? 'column' : 'column-reverse',
              gap,
            }}
          >
            {((order === 'newest-first') === discard ? candidates : [...candidates].reverse()).map(
              (item) => (
                <Notice
                  right={right}
                  showProgress={showProgress}
                  closable={closable}
                  key={item.id}
                  item={item}
                  visible={shown.includes(item.id)}
                  pauseOnHover={pauseOnHover}
                  animation={animation}
                  className={className}
                  dismiss={dismiss}
                  remove={remove}
                />
              ),
            )}
          </div>,
          document.body,
        )}
    </Context.Provider>
  )
}

function Notice({
  showProgress,
  closable,
  right,
  item,
  visible,
  pauseOnHover,
  animation,
  className,
  dismiss,
  remove,
}: {
  showProgress: boolean
  closable: boolean
  right: boolean
  item: Item
  visible: boolean
  pauseOnHover: boolean
  className?: string
  animation: AnimationOptions
  dismiss: Notifications['dismiss']
  remove: Notifications['dismiss']
}) {
  const bar = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const { id, clock, duration, closing } = item
  const running = visible && !closing && !focus && !(hover && pauseOnHover)
  // Save elapsed time on pause, including when a resize sends this row back to the queue.
  useLayoutEffect(() => {
    const node = bar.current
    if (!running || !duration) return
    const start = performance.now()
    const remaining = clock.remaining
    const movement = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const animation = node?.animate?.(
      [{ transform: 'scaleX(' + remaining / duration + ')' }, { transform: 'scaleX(0)' }],
      {
        duration: remaining,
        fill: 'forwards',
        easing: movement
          ? 'steps(' + Math.max(1, Math.ceil(remaining / 1000)) + ', end)'
          : 'linear',
      },
    )
    const timeout = setTimeout(() => dismiss(id), remaining)
    return () => {
      clearTimeout(timeout)
      clock.remaining = Math.max(0, remaining - (performance.now() - start))
      animation?.cancel()
      if (node) node.style.transform = 'scaleX(' + clock.remaining / duration + ')'
    }
  }, [running, duration, id, clock, dismiss, showProgress])
  useLayoutEffect(() => {
    if (!closing) return
    const delay =
      animation.motion && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? durationMs(animation.motionDuration)
        : 0
    if (!delay) {
      remove(id)
      return
    }
    const timer = setTimeout(() => remove(id), delay)
    return () => clearTimeout(timer)
  }, [closing, id, animation.motion, animation.motionDuration, remove])
  const tone = colors[item.variant ?? 'info']
  return (
    <div
      {...motionProps({
        ...animation,
        motion: visible && animation.motion,
        motionVisible: visible && !closing,
        style: {
          minHeight,
          maxHeight: '100%',
          position: visible ? 'relative' : 'absolute',
          width: '100%',
          flexShrink: 0,
          pointerEvents: visible && !closing ? 'auto' : 'none',
        },
      })}
      data-notice={id}
      role="group"
      aria-label={item.ariaLabel ?? (typeof item.title === 'string' ? item.title : 'Notification')}
      aria-hidden={!visible || !!closing}
      className={cn(
        'komponents box-border overflow-hidden rounded-lg shadow-md border border-solid border-border bg-card text-foreground',
        className,
      )}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHover(true)
      }}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
    >
      <div
        className="komponents k-scroll flex gap-3 items-start p-4 box-border overflow-auto"
        style={{ maxHeight: 'min(40dvh, calc(100dvh - 36px))' }}
      >
        <span aria-hidden className={cn('komponents mt-2 size-2 shrink-0 rounded-full', tone)} />
        <div className="komponents min-w-0 grow" style={{ overflowWrap: 'anywhere' }}>
          {item.content ?? (
            <>
              {item.title != null && (
                <strong className="komponents block font-semibold text-base">{item.title}</strong>
              )}
              {item.description && (
                <div className="komponents mt-1 text-sm text-muted-foreground">
                  {item.description}
                </div>
              )}
            </>
          )}
        </div>
        {closable && (
          <button
            type="button"
            aria-label={
              'Dismiss ' +
              (item.ariaLabel ?? (typeof item.title === 'string' ? item.title : 'notification'))
            }
            onClick={() => dismiss(id)}
            className="komponents inline-flex items-center justify-center size-7 shrink-0 p-0 border-0 rounded-sm bg-transparent text-muted-foreground hover:bg-muted cursor-pointer focus-visible:outline-ring"
          >
            <svg width="16" height="16" aria-hidden viewBox="0 0 16 16" fill="none">
              <path
                d="M3 3l10 10M13 3L3 13"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>
      {showProgress && duration > 0 && (
        <div
          aria-hidden
          style={{ position: 'absolute', inset: 'auto 0 0', height: 3 }}
          className="komponents bg-secondary"
        >
          <div
            data-countdown=""
            ref={bar}
            style={{ transformOrigin: right ? 'right' : 'left' }}
            className={cn('komponents h-full', tone)}
          />
        </div>
      )}
    </div>
  )
}
