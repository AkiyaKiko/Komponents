'use client'
import { useRef, useState } from 'react'
import { Empty } from './empty'
import type { EmptyProps } from './empty'
import { Button } from '../button/button'
import type { ButtonProps } from '../button/button'
import { FolderOpen } from 'lucide-react'
export function EmptyExample({
  showIcon = true,
  showMedia = false,
  caption = '',
  showAction = true,
  primaryButton,
  title = 'No files selected',
  description = 'Choose a local file to get started.',
  ...options
}: EmptyProps & {
  showIcon?: boolean
  showMedia?: boolean
  caption?: string
  showAction?: boolean
  primaryButton?: ButtonProps
} = {}) {
  const input = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState('')
  const open = () => input.current?.click()
  return (
    <>
      <input
        hidden
        ref={input}
        type="file"
        onChange={(event) => setFile(event.currentTarget.files?.[0]?.name ?? '')}
      />
      {file ? (
        <Button
          variant="soft"
          onClick={() => {
            setFile('')
            if (input.current) input.current.value = ''
          }}
        >
          {file} ×
        </Button>
      ) : (
        <Empty
          {...options}
          children={caption || undefined}
          media={
            showMedia ? (
              <svg width="96" height="56" viewBox="0 0 96 56" aria-hidden>
                <rect width="96" height="56" rx="9" fill="currentColor" opacity=".07" />
                <path d="M12 43 35 18 52 33 64 22 84 43Z" fill="currentColor" opacity=".4" />
                <circle cx="76" cy="14" r="5" fill="currentColor" />
              </svg>
            ) : undefined
          }
          icon={showIcon ? <FolderOpen aria-hidden /> : null}
          title={title}
          description={description}
          action={
            showAction ? <Button children="Choose file" {...primaryButton} onClick={open} /> : null
          }
        />
      )}
    </>
  )
}
