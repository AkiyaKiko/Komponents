'use client'
import { useState, useRef, useId, type ComponentPropsWithRef } from 'react'
import { Button } from '../button/button.js'
import { cn } from '../../lib/cn.js'
import { motionProps, type MotionProps } from '../../lib/motion.js'

export type FileRejection = {
  file: File
  reason: 'type' | 'size' | 'count' | 'custom'
  message: string
}
export type FilePickerProps = MotionProps &
  Omit<ComponentPropsWithRef<'div'>, 'defaultValue' | 'onChange'> & {
    value?: File[]
    defaultValue?: File[]
    onValueChange?: (files: File[]) => void
    onReject?: (errors: FileRejection[]) => void
    /** Return an error message to reject a file. */
    validate?: (file: File) => string | undefined | null
    /** Client-side filter only. Validate untrusted files again before processing. */
    accept?: string
    multiple?: boolean
    /** Multiple selection appends by default. */
    mode?: 'append' | 'replace'
    maxFiles?: number
    /** Bytes per file. */
    maxSize?: number
    variant?: 'button' | 'dropzone'
    disabled?: boolean
    loading?: boolean
    showFileList?: boolean
    triggerClassName?: string
    capture?: 'user' | 'environment' | boolean
  }
function matches(file: File, accept: string) {
  const types = accept
    .toLowerCase()
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean)
  const mime = file.type.toLowerCase()
  return (
    !types.length ||
    types.some(
      (t) =>
        t === '*/*' ||
        (t.startsWith('.')
          ? file.name.toLowerCase().endsWith(t)
          : t.endsWith('/*')
            ? mime.startsWith(t.slice(0, -1))
            : mime === t),
    )
  )
}
function bytes(size: number) {
  const i = Math.min(4, Math.floor(Math.log(Math.max(1, size)) / Math.log(1024)))
  return Number((size / 1024 ** i).toFixed(1)) + ' ' + ['B', 'KiB', 'MiB', 'GiB', 'TiB'][i]
}
export function FilePicker({
  value,
  defaultValue = [],
  onValueChange,
  onReject,
  validate,
  accept = '',
  multiple = false,
  mode = 'append',
  maxFiles = Infinity,
  maxSize = Infinity,
  variant = 'button',
  disabled,
  loading,
  showFileList = true,
  triggerClassName,
  capture,
  children,
  className,
  ...props
}: FilePickerProps) {
  const input = useRef<HTMLInputElement>(null)
  const errorId = useId()
  const [local, setLocal] = useState(defaultValue)
  const [errors, setErrors] = useState<FileRejection[]>([])
  const [drag, setDrag] = useState(false)
  const files = value ?? local
  const locked = !!(disabled || loading)
  function change(next: File[]) {
    if (locked) return
    if (value === undefined) setLocal(next)
    onValueChange?.(next)
  }
  function select(batch: File[]) {
    if (locked || !batch.length) return
    const next = multiple && mode === 'append' ? [...files] : []
    const initial = next.length
    const rejected: FileRejection[] = []
    const limit = Math.max(0, Math.floor(multiple ? maxFiles : Math.min(1, maxFiles)))
    for (const file of batch) {
      if (!matches(file, accept))
        rejected.push({ file, reason: 'type', message: 'Expected ' + accept })
      else if (file.size > maxSize)
        rejected.push({ file, reason: 'size', message: 'Maximum size ' + bytes(maxSize) })
      else if (next.length >= limit)
        rejected.push({ file, reason: 'count', message: 'File limit ' + limit })
      else {
        const message = validate?.(file)
        if (message) rejected.push({ file, reason: 'custom', message })
        else next.push(file)
      }
    }
    setErrors(rejected)
    if (rejected.length) onReject?.(rejected)
    if (next.length > initial) change(next)
  }
  const zone = variant === 'dropzone'
  return (
    <div
      {...motionProps(props)}
      className={cn('komponents grid min-w-0 max-w-full gap-2 text-sm text-foreground', className)}
    >
      <input
        hidden
        ref={input}
        type="file"
        multiple={multiple}
        accept={accept}
        capture={capture}
        disabled={locked}
        onChange={(e) => {
          const batch = Array.from(e.currentTarget.files ?? [])
          e.currentTarget.value = ''
          select(batch)
        }}
      />
      <div
        className="komponents min-w-0"
        onDragOver={(e) => {
          if (zone) {
            e.preventDefault()
            if (!locked) setDrag(true)
          }
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          if (zone) {
            e.preventDefault()
            setDrag(false)
            select(Array.from(e.dataTransfer.files))
          }
        }}
      >
        <Button
          variant="outline"
          disabled={locked}
          loading={loading}
          aria-describedby={errors.length ? errorId : undefined}
          onClick={() => input.current?.click()}
          className={cn(
            'komponents max-w-full whitespace-normal [overflow-wrap:anywhere]',
            zone && 'w-full h-auto min-h-28 py-4 border-dashed flex-col text-accent-foreground',
            zone && drag && !locked && 'bg-accent border-primary',
            triggerClassName,
          )}
        >
          {children ?? (multiple ? 'Choose files' : 'Choose file')}
          {zone && <span className="komponents text-muted-foreground text-sm">or drop here</span>}
        </Button>
      </div>
      {showFileList && files.length > 0 && (
        <>
          <ul className="komponents list-none p-0 m-0 grid min-w-0 gap-1">
            {files.map((file, i) => (
              <li key={i} className="komponents flex min-w-0 items-center gap-2">
                <span className="komponents truncate grow" title={file.name}>
                  {file.name}
                </span>
                <span className="komponents text-muted-foreground shrink-0">
                  {bytes(file.size)}
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={'Remove ' + file.name}
                  disabled={locked}
                  onClick={() => {
                    setErrors([])
                    change(files.filter((_, j) => i !== j))
                  }}
                >
                  ×
                </Button>
              </li>
            ))}
          </ul>
          <Button
            variant="ghost"
            size="sm"
            disabled={locked}
            onClick={() => {
              setErrors([])
              change([])
            }}
          >
            Clear files
          </Button>
        </>
      )}
      <div
        id={errorId}
        role="alert"
        className="komponents empty:hidden text-danger [overflow-wrap:anywhere]"
      >
        {errors.map(({ file, message }, i) => (
          <div key={i}>
            {file.name} — {message}
          </div>
        ))}
      </div>
    </div>
  )
}
