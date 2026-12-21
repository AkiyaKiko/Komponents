'use client'
import { useState } from 'react'
import { FilePicker } from './file-picker'
import type { FilePickerProps } from './file-picker'
export function FilePickerExample({
  label = 'Choose files',
  controlled = false,
  rejectEmpty = false,
  seed = false,
  captureMode = 'off',
  ...options
}: FilePickerProps & {
  label?: string
  controlled?: boolean
  rejectEmpty?: boolean
  seed?: boolean
  captureMode?: string
} = {}) {
  const [initial] = useState(() =>
    seed && typeof File !== 'undefined'
      ? [new File(['Example'], 'example.txt', { type: 'text/plain' })]
      : [],
  )
  const [files, setFiles] = useState(initial)
  const [rejected, setRejected] = useState(0)
  return (
    <div style={{ width: 'min(340px,100%)' }}>
      <FilePicker
        {...options}
        value={controlled ? files : undefined}
        defaultValue={controlled ? undefined : initial}
        capture={
          captureMode === 'user' || captureMode === 'environment'
            ? captureMode
            : captureMode === 'auto'
              ? true
              : undefined
        }
        validate={rejectEmpty ? (file) => (file.size === 0 ? 'Empty file' : null) : undefined}
        onValueChange={setFiles}
        onReject={(errors) => setRejected((total) => total + errors.length)}
      >
        {label}
      </FilePicker>
      <output>
        {files.length} selected{rejected > 0 ? ' · ' + rejected + ' rejected in total' : ''}
      </output>
    </div>
  )
}
