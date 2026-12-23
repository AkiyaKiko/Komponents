'use client'

import {
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import {
  Captions,
  CaptionsOff,
  FastForward,
  Maximize,
  Minimize,
  Pause,
  PictureInPicture2,
  Play,
  RefreshCw,
  Rewind,
  RotateCcw,
  Settings2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { IconButton } from '../icon-button/icon-button.js'
import { Select } from '../select/select.js'

export type VideoSource = { src: string; label: string }
export type VideoPlayerProps = MotionProps &
  Omit<ComponentPropsWithRef<'video'>, 'controls' | 'src'> & {
    src: string
    /** Alternate encodes of the same timeline. Include src to give it a custom label. */
    sources?: readonly VideoSource[]
    /** Place custom controls on the image, below it, or use the platform player. */
    controls?: 'overlay' | 'dock' | 'native'
    aspectRatio?: CSSProperties['aspectRatio']
    fit?: 'contain' | 'cover' | 'fill'
    /** CSS color for elapsed time and volume. Defaults to the current theme. */
    accentColor?: string
    /** Seconds per skip button, double tap or arrow key. */
    seekSeconds?: number
    /** Milliseconds until overlay controls hide during playback. Zero keeps them visible. */
    hideDelay?: number
    /** Swipe to seek or adjust volume and image brightness. */
    gestures?: boolean
    /** Enable shortcuts while focus is in the player. */
    shortcuts?: boolean
    /** Initial volume from 0 to 1. */
    defaultVolume?: number
    /** Available playback speeds, from 0.25 to 4. */
    rates?: readonly number[]
  }

type MobileVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void
  webkitExitFullscreen?: () => void
  webkitDisplayingFullscreen?: boolean
  webkitPresentationMode?: string
  webkitSupportsPresentationMode?: (mode: string) => boolean
  webkitSetPresentationMode?: (mode: string) => void
}
type Drag = {
  x: number
  y: number
  width: number
  height: number
  left: boolean
  id: number
  time: number
  volume: number
  brightness: number
  axis?: 'x' | 'y'
}
const clamp = (n: number, max = 1) => Math.max(0, Math.min(max, Number.isFinite(n) ? n : 0))
function timeLabel(seconds: number) {
  if (!Number.isFinite(seconds)) return 'LIVE'
  const total = Math.floor(Math.max(0, seconds))
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    (total >= 3600 ? Math.floor(total / 3600) + ':' : '') +
    pad(Math.floor(total / 60) % 60) +
    ':' +
    pad(total % 60)
  )
}
function readMedia(video: HTMLVideoElement) {
  const { currentTime, duration, volume, muted, playbackRate, paused, ended, buffered, error } =
    video
  let loaded = 0
  for (let i = 0; i < buffered.length; i++) {
    if (buffered.start(i) <= currentTime && buffered.end(i) >= currentTime) loaded = buffered.end(i)
  }
  return {
    time: currentTime,
    duration: duration || 0,
    volume,
    muted,
    rate: playbackRate,
    paused,
    ended,
    loaded,
    failed: !!error,
  }
}
function captionTracks(video: HTMLVideoElement) {
  return Array.from(video.textTracks ?? []).filter((track) =>
    ['captions', 'subtitles'].includes(track.kind),
  )
}
const mediaEvents = [
  'play',
  'pause',
  'ended',
  'loadedmetadata',
  'durationchange',
  'volumechange',
  'ratechange',
  'timeupdate',
  'progress',
  'error',
  'emptied',
  'seeked',
]
const ratesDefault = [0.5, 0.75, 1, 1.25, 1.5, 2]

/** Native attributes, events and ref target the video. className and style size its outer frame. */
export function VideoPlayer({
  ref,
  src,
  sources = [],
  controls = 'overlay',
  aspectRatio = '16 / 9',
  fit = 'contain',
  accentColor,
  seekSeconds = 10,
  hideDelay = 2800,
  gestures = true,
  shortcuts = true,
  defaultVolume = 1,
  rates = ratesDefault,
  title,
  className,
  style,
  playsInline = true,
  children,
  motion,
  exitMotion,
  motionDuration,
  motionVisible,
  ...videoProps
}: VideoPlayerProps) {
  const root = useRef<HTMLDivElement>(null)
  const video = useRef<MobileVideo>(null)
  const settings = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const panelId = useId()
  useImperativeHandle(ref, () => video.current!, [])
  const [choice, setChoice] = useState({ base: src, url: src })
  const qualities = sources.some((s) => s.src === src)
    ? sources
    : [{ src, label: 'Original' }, ...sources]
  const url = choice.base === src && qualities.some((s) => s.src === choice.url) ? choice.url : src
  const pending = useRef<{
    url: string
    time: number
    resume: boolean
    rate: number
    caption: number
  } | null>(null)
  const [media, setMedia] = useState({
    paused: true,
    ended: false,
    failed: false,
    time: 0,
    duration: 0,
    loaded: 0,
    volume: clamp(defaultVolume),
    muted: !!videoProps.muted,
    rate: 1,
  })
  const [tracks, setTracks] = useState<string[]>([])
  const [caption, setCaption] = useState(-1)
  const [busy, setBusy] = useState(false)
  const [pip, setPip] = useState(false)
  const [full, setFull] = useState(false)
  const [support, setSupport] = useState({ pip: false, full: false })
  const [open, setOpen] = useState(false)
  const [idle, setIdle] = useState(false)
  const [notice, setNotice] = useState('')
  const [brightness, setBrightness] = useState(1)
  const [hover, setHover] = useState<number>()
  const hideTimer = useRef<number>(undefined)
  const messageTimer = useRef<number>(undefined)
  const tapTimer = useRef<number>(undefined)
  const drag = useRef<Drag | null>(null)
  const native = controls === 'native'
  const seekable = media.duration > 0 && Number.isFinite(media.duration)
  const silent = media.muted || media.volume === 0
  const interval = clamp(seekSeconds, 3600) || 10
  const speeds = [...new Set([...rates, 1, media.rate])]
    .filter((n) => n >= 0.25 && n <= 4)
    .sort((a, b) => a - b)
  const hidden = idle && !open && !media.paused && !busy && controls === 'overlay' && hideDelay > 0

  const tell = useCallback((message: string) => {
    setNotice(message)
    window.clearTimeout(messageTimer.current)
    messageTimer.current = window.setTimeout(() => setNotice(''), 1100)
  }, [])
  const wake = useCallback(() => {
    setIdle(false)
    window.clearTimeout(hideTimer.current)
    if (hideDelay > 0) hideTimer.current = window.setTimeout(() => setIdle(true), hideDelay)
  }, [hideDelay])
  const play = useCallback(() => {
    const el = video.current!
    if (el.ended) el.currentTime = 0
    void el.play().catch((error: DOMException) => {
      if (error.name !== 'AbortError' && video.current === el) tell('Press play to resume')
    })
  }, [tell])
  function toggle() {
    const el = video.current!
    if (el.paused) play()
    else el.pause()
  }
  function seek(seconds: number) {
    const el = video.current!
    if (Number.isFinite(el.duration) && el.duration > 0)
      el.currentTime = clamp(seconds, el.duration)
  }
  function skip(delta: number) {
    if (!seekable) return
    seek(video.current!.currentTime + delta)
    tell((delta > 0 ? '+' : '') + delta + ' s')
  }
  const [systemVolume, setSystemVolume] = useState(false)
  function volume(value: number) {
    const el = video.current!
    const next = clamp(value)
    if (!systemVolume) {
      try {
        el.volume = next
      } catch {
        /* Some devices only accept hardware volume changes. */
      }
    }
    if (systemVolume || Math.abs(el.volume - next) > 0.001) {
      setSystemVolume(true)
      tell('Use device volume buttons')
      return false
    }
    el.muted = el.volume === 0
    return true
  }
  function toggleMute() {
    const el = video.current!
    if (!el.volume) volume(1)
    else el.muted = !el.muted
  }
  function showTrack(index: number) {
    captionTracks(video.current!).forEach((track, i) => {
      track.mode = i === index ? 'showing' : 'disabled'
    })
  }
  function changeSource(next: string) {
    const el = video.current!
    pending.current = {
      url: next,
      time: el.currentTime,
      resume: !el.paused,
      rate: el.playbackRate,
      caption,
    }
    setChoice({ base: src, url: next })
  }
  async function fullscreen() {
    if (!root.current || !video.current) return
    try {
      if (document.fullscreenElement === root.current) await document.exitFullscreen()
      else if (video.current.webkitDisplayingFullscreen) video.current.webkitExitFullscreen?.()
      else if (document.fullscreenEnabled && root.current.requestFullscreen) {
        const el = video.current
        try {
          await root.current.requestFullscreen()
        } catch {
          if (el.webkitEnterFullscreen) el.webkitEnterFullscreen()
          else tell('Fullscreen unavailable')
        }
      } else video.current.webkitEnterFullscreen?.()
    } catch {
      tell('Fullscreen unavailable')
    }
  }
  async function picture() {
    try {
      if (document.pictureInPictureElement === video.current) await document.exitPictureInPicture()
      else if (document.pictureInPictureEnabled && video.current?.requestPictureInPicture)
        await video.current.requestPictureInPicture()
      else video.current?.webkitSetPresentationMode?.(pip ? 'inline' : 'picture-in-picture')
    } catch {
      tell('Picture-in-picture unavailable')
    }
  }
  useEffect(() => {
    const el = video.current!
    try {
      el.volume = clamp(defaultVolume)
      if (Math.abs(el.volume - clamp(defaultVolume)) > 0.001) setSystemVolume(true)
    } catch {
      setSystemVolume(true)
    }
  }, [defaultVolume])
  useEffect(() => {
    const el = video.current!
    const sync = () => setMedia(readMedia(el))
    const display = () => {
      setFull(document.fullscreenElement === root.current || !!el.webkitDisplayingFullscreen)
      setPip(
        document.pictureInPictureElement === el ||
          el.webkitPresentationMode === 'picture-in-picture',
      )
    }
    const syncTracks = () => {
      const list = captionTracks(el)
      setTracks(list.map((track) => track.label || track.language || 'Captions'))
      setCaption(list.findIndex((t) => t.mode === 'showing'))
    }
    const waiting = () => setBusy(true)
    const ready = () => setBusy(false)
    const load = () => {
      const snapshot = pending.current
      pending.current = null
      if (snapshot && snapshot.url === el.getAttribute('src')) {
        seek(snapshot.time)
        el.playbackRate = snapshot.rate
        showTrack(snapshot.caption)
        if (snapshot.resume) play()
        else el.pause()
      }
      syncTracks()
      sync()
    }
    const support = () =>
      setSupport({
        pip: !!(
          (document.pictureInPictureEnabled && el.requestPictureInPicture) ||
          el.webkitSupportsPresentationMode?.('picture-in-picture')
        ),
        full: !!(document.fullscreenEnabled || el.webkitEnterFullscreen),
      })
    support()
    el.addEventListener('loadedmetadata', support)
    const safariEvents = [
      'webkitbeginfullscreen',
      'webkitendfullscreen',
      'webkitpresentationmodechanged',
    ]
    safariEvents.forEach((event) => el.addEventListener(event, display))
    mediaEvents.forEach((event) => el.addEventListener(event, sync))
    const done = ['playing', 'canplay', 'pause', 'ended', 'error', 'emptied']
    done.forEach((event) => el.addEventListener(event, ready))
    el.addEventListener('waiting', waiting)
    el.addEventListener('loadedmetadata', load)
    el.addEventListener('enterpictureinpicture', display)
    el.addEventListener('leavepictureinpicture', display)
    document.addEventListener('fullscreenchange', display)
    const events = ['change', 'addtrack', 'removetrack']
    events.forEach((event) => el.textTracks?.addEventListener?.(event, syncTracks))
    sync()
    syncTracks()
    display()
    return () => {
      el.removeEventListener('loadedmetadata', support)
      safariEvents.forEach((event) => el.removeEventListener(event, display))
      mediaEvents.forEach((event) => el.removeEventListener(event, sync))
      done.forEach((event) => el.removeEventListener(event, ready))
      el.removeEventListener('waiting', waiting)
      el.removeEventListener('loadedmetadata', load)
      el.removeEventListener('enterpictureinpicture', display)
      el.removeEventListener('leavepictureinpicture', display)
      document.removeEventListener('fullscreenchange', display)
      events.forEach((event) => el.textTracks?.removeEventListener?.(event, syncTracks))
      window.clearTimeout(messageTimer.current)
      window.clearTimeout(tapTimer.current)
    }
  }, [play])
  useEffect(() => {
    wake()
    return () => window.clearTimeout(hideTimer.current)
  }, [media.paused, wake, controls, open])
  useEffect(() => {
    if (native) setOpen(false)
    else if (open) panel.current?.focus({ preventScroll: true })
  }, [open, native])

  function closePanel() {
    setOpen(false)
    settings.current?.focus({ preventScroll: true })
  }
  function keyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape' && open) {
      e.preventDefault()
      e.stopPropagation()
      closePanel()
      return
    }
    if (
      native ||
      !shortcuts ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.defaultPrevented ||
      (e.target as HTMLElement).closest('input,select,textarea,[contenteditable]')
    )
      return
    const el = video.current!
    switch (e.key.toLowerCase()) {
      case ' ':
        if ((e.target as HTMLElement).closest('button')) return
        toggle()
        break
      case 'k':
        toggle()
        break
      case 'm':
        toggleMute()
        break
      case 'f':
        if (!support.full) return
        void fullscreen()
        break
      case 'c':
        if (!tracks.length) return
        showTrack(caption < 0 ? 0 : -1)
        break
      case 'arrowleft':
      case 'j':
        skip(-interval)
        break
      case 'arrowright':
      case 'l':
        skip(interval)
        break
      case 'arrowup':
        volume(el.volume + 0.05)
        break
      case 'arrowdown':
        volume(el.volume - 0.05)
        break
      case 'home':
        seek(0)
        break
      case 'end':
        seek(media.duration)
        break
      default:
        return
    }
    wake()
    e.preventDefault()
    e.stopPropagation()
  }
  function start(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0 || !gestures) return
    const { width, height, left } = e.currentTarget.getBoundingClientRect()
    e.currentTarget.setPointerCapture?.(e.pointerId)
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      width,
      height,
      left: e.clientX - left < width / 2,
      id: e.pointerId,
      time: video.current!.currentTime,
      volume: silent ? 0 : media.volume,
      brightness,
    }
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current
    if (!d || e.pointerId !== d.id || !gestures) return
    const dx = e.clientX - d.x,
      dy = d.y - e.clientY
    if (!d.axis && Math.max(Math.abs(dx), Math.abs(dy)) < 9) return
    d.axis ??= Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
    window.clearTimeout(tapTimer.current)
    tapTimer.current = undefined
    if (d.axis === 'x' && seekable) {
      const time = clamp(d.time + (dx / d.width) * Math.min(media.duration, 120), media.duration)
      seek(time)
      tell(timeLabel(time))
    } else if (d.axis === 'y' && d.left) {
      const light = Math.max(0.25, clamp(d.brightness + dy / d.height, 1.75))
      setBrightness(light)
      tell('Brightness ' + Math.round(light * 100) + '%')
    } else if (d.axis === 'y') {
      if (!volume(d.volume + dy / d.height)) return
      tell('Volume ' + Math.round(video.current!.volume * 100) + '%')
    }
  }
  function end(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current
    if (!gestures || !d || d.id !== e.pointerId) return
    drag.current = null
    if (d.axis) return
    if (tapTimer.current !== undefined) {
      window.clearTimeout(tapTimer.current)
      tapTimer.current = undefined
      if (e.pointerType === 'mouse') void fullscreen()
      else skip(d.left ? -interval : interval)
      return
    }
    const touch = e.pointerType !== 'mouse'
    // Start playback while the touch still carries user activation.
    if (touch && video.current?.paused) play()
    tapTimer.current = window.setTimeout(() => {
      tapTimer.current = undefined
      if (!touch) toggle()
    }, 245)
  }
  const progress = seekable ? (media.time / media.duration) * 100 : 0
  const buffer = seekable ? (media.loaded / media.duration) * 100 : 0
  const icon = (
    label: string,
    Icon: typeof Play,
    action: () => void,
    disabled = false,
    extra = '',
  ) => (
    <IconButton
      aria-label={label}
      title={label}
      className={cn('k-vp-action', extra)}
      onClick={action}
      disabled={disabled}
    >
      <Icon aria-hidden size={18} />
    </IconButton>
  )
  const seekButtons = (
    <>
      {icon('Back ' + interval + ' seconds', Rewind, () => skip(-interval), !seekable)}
      {icon('Forward ' + interval + ' seconds', FastForward, () => skip(interval), !seekable)}
    </>
  )
  const volumeSlider = !systemVolume && (
    <input
      type="range"
      className="k-vp-range"
      aria-label="Volume"
      min={0}
      max={1}
      step={0.01}
      value={silent ? 0 : media.volume}
      aria-valuetext={Math.round((silent ? 0 : media.volume) * 100) + '%'}
      style={{ '--k-played': (silent ? 0 : media.volume * 100) + '%' } as CSSProperties}
      onChange={(e) => volume(e.currentTarget.valueAsNumber)}
    />
  )
  const pipButton =
    support.pip &&
    !videoProps.disablePictureInPicture &&
    icon(
      pip ? 'Exit picture-in-picture' : 'Picture-in-picture',
      PictureInPicture2,
      () => void picture(),
      !media.duration,
    )
  return (
    <div
      ref={root}
      data-fullscreen={full || undefined}
      role="region"
      aria-label={title || 'Video player'}
      className={cn(
        'komponents k-video rounded-lg bg-card font-sans text-foreground shadow-md',
        className,
      )}
      {...motionProps({
        motion,
        exitMotion,
        motionDuration,
        motionVisible,
        style: { '--k-video-accent': accentColor, ...style } as CSSProperties,
      })}
      data-controls={controls}
      aria-keyshortcuts={
        shortcuts && !native ? 'Space K M C F ArrowLeft ArrowRight ArrowUp ArrowDown' : undefined
      }
      data-idle={hidden ? '' : undefined}
      onKeyDown={keyDown}
      tabIndex={native ? undefined : 0}
      onFocus={wake}
      onPointerMove={wake}
      onPointerDown={wake}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="k-vp-screen" style={{ aspectRatio }}>
        <video
          {...videoProps}
          ref={video}
          src={url}
          playsInline={playsInline}
          controls={native}
          aria-label={videoProps['aria-label'] ?? title ?? 'Video'}
          style={{
            objectFit: fit,
            filter:
              native || !gestures || brightness === 1 ? 'none' : 'brightness(' + brightness + ')',
          }}
        >
          {children}
        </video>
        {!native && (
          <>
            <button
              type="button"
              className="k-vp-surface"
              aria-label="Toggle playback"
              tabIndex={-1}
              style={{ touchAction: gestures ? 'none' : 'manipulation' }}
              onPointerDown={start}
              onPointerMove={move}
              onPointerUp={end}
              onPointerCancel={() => {
                drag.current = null
              }}
              onClick={(e) => {
                if (!gestures || e.detail === 0) toggle()
              }}
            />
            {title && <div className="k-vp-title">{title}</div>}
            {media.failed ? (
              <div role="alert" className="k-vp-notice">
                Video unavailable
                {icon('Retry', RefreshCw, () => {
                  video.current!.load()
                  play()
                })}
              </div>
            ) : notice || busy ? (
              <div role="status" className="k-vp-notice">
                {notice || 'Buffering…'}
              </div>
            ) : (
              media.paused &&
              icon(
                media.ended ? 'Replay' : 'Start playback',
                media.ended ? RotateCcw : Play,
                () => {
                  root.current?.focus({ preventScroll: true })
                  play()
                },
                false,
                'k-vp-center',
              )
            )}
          </>
        )}
      </div>
      {!native && (
        <>
          <div className="k-vp-bar" role="group" aria-label="Playback controls">
            <div className="k-vp-timeline">
              <input
                type="range"
                aria-label="Seek"
                className="k-vp-range"
                min={0}
                max={seekable ? media.duration : 1}
                step={0.01}
                disabled={!seekable}
                value={seekable ? media.time : 0}
                aria-valuetext={timeLabel(media.time)}
                style={
                  { '--k-played': progress + '%', '--k-buffered': buffer + '%' } as CSSProperties
                }
                onChange={(e) => seek(e.currentTarget.valueAsNumber)}
                onPointerMove={(e) => {
                  const { left, width } = e.currentTarget.getBoundingClientRect()
                  setHover(clamp((e.clientX - left) / width))
                }}
                onPointerLeave={() => setHover(undefined)}
              />
              {hover !== undefined && seekable && (
                <span
                  className="k-vp-tip"
                  style={{ left: 'clamp(2.4rem,' + hover * 100 + '%,100% - 2.4rem)' }}
                >
                  {timeLabel(hover * media.duration)}
                </span>
              )}
            </div>
            <div className="k-vp-row">
              {icon(
                media.paused ? 'Play' : 'Pause',
                media.paused ? Play : Pause,
                toggle,
                media.failed,
              )}
              <div className="k-vp-wide">{seekButtons}</div>
              {icon(silent ? 'Unmute' : 'Mute', silent ? VolumeX : Volume2, toggleMute)}
              <div className="k-vp-wide k-vp-volume">{volumeSlider}</div>
              <span className="k-vp-time">
                {timeLabel(media.time)}
                <span> / {timeLabel(media.duration)}</span>
              </span>
              <div className="k-vp-wide">
                {tracks.length > 0 &&
                  icon(
                    caption < 0 ? 'Show captions' : 'Hide captions',
                    caption < 0 ? Captions : CaptionsOff,
                    () => showTrack(caption < 0 ? 0 : -1),
                  )}
                {pipButton}
              </div>
              <IconButton
                className="k-vp-action"
                ref={settings}
                aria-label="Playback settings"
                title="Playback settings"
                aria-controls={open ? panelId : undefined}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                <Settings2 size={18} aria-hidden />
              </IconButton>
              {support.full &&
                icon(
                  full ? 'Exit fullscreen' : 'Fullscreen',
                  full ? Minimize : Maximize,
                  () => void fullscreen(),
                )}
            </div>
          </div>
          {open && (
            <div
              className="k-vp-dismiss"
              aria-hidden
              onPointerDown={(e) => {
                e.preventDefault()
                closePanel()
              }}
            />
          )}
          {open && (
            <div
              id={panelId}
              ref={panel}
              className="k-vp-settings k-scroll"
              tabIndex={-1}
              role="group"
              aria-label="Settings"
            >
              <header>Playback {icon('Close settings', X, closePanel)}</header>
              <div className="k-vp-small">
                {seekButtons}
                {volumeSlider}
                {pipButton}
              </div>
              <label>
                Speed
                <Select
                  aria-label="Speed"
                  value={media.rate}
                  onChange={(e) => {
                    video.current!.playbackRate = Number(e.target.value)
                  }}
                >
                  {speeds.map((n) => (
                    <option key={n} value={n}>
                      {n}×
                    </option>
                  ))}
                </Select>
              </label>
              {qualities.length > 1 && (
                <label>
                  Quality
                  <Select
                    aria-label="Quality"
                    value={url}
                    onChange={(e) => changeSource(e.target.value)}
                  >
                    {qualities.map((q) => (
                      <option key={q.src} value={q.src}>
                        {q.label}
                      </option>
                    ))}
                  </Select>
                </label>
              )}
              {tracks.length > 0 && (
                <label>
                  Captions
                  <Select
                    aria-label="Captions"
                    value={caption}
                    onChange={(e) => showTrack(Number(e.target.value))}
                  >
                    <option value={-1}>Off</option>
                    {tracks.map((name, i) => (
                      <option key={i} value={i}>
                        {name}
                      </option>
                    ))}
                  </Select>
                </label>
              )}
              {gestures && (
                <label>
                  Brightness
                  <input
                    type="range"
                    className="k-vp-range"
                    min=".25"
                    max="1.75"
                    step=".05"
                    value={brightness}
                    onChange={(e) => setBrightness(e.currentTarget.valueAsNumber)}
                    style={
                      { '--k-played': ((brightness - 0.25) / 1.5) * 100 + '%' } as CSSProperties
                    }
                  />
                </label>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
