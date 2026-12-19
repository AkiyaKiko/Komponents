'use client'
import { useState } from 'react'
import {
  ToastProvider,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastViewport,
} from './toast'
import type { ToastProps } from './toast'
export function ToastExample(options: ToastProps = {}) {
  const [open, setOpen] = useState(false)
  return (
    <ToastProvider>
      <button
        style={{
          background: 'var(--komponents-primary, #5d61b5)',
          color: 'var(--komponents-primary-foreground, white)',
          padding: '10px 16px',
          borderRadius: 8,
          border: 0,
          cursor: 'pointer',
        }}
        type="button"
        onClick={() => setOpen(true)}
      >
        Show notification
      </button>
      <Toast {...options} open={open} onOpenChange={setOpen}>
        <ToastTitle>Saved</ToastTitle>
        <ToastDescription>Your changes are live.</ToastDescription>
        <ToastClose>Dismiss</ToastClose>
      </Toast>
      <ToastViewport />
    </ToastProvider>
  )
}
