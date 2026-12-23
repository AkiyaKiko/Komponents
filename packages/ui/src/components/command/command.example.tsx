'use client'
import { Command } from './command'
import type { MotionProps } from '../../lib/motion'
import { useState, useEffect } from 'react'
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from '../dialog/dialog'
export function CommandExample({
  dialog = true,
  grouped = true,
  shortcuts = true,
  emptyText = 'No matching commands',
  placeholder = 'Search commands',
  ...options
}: MotionProps & {
  dialog?: boolean
  grouped?: boolean
  shortcuts?: boolean
  emptyText?: string
  placeholder?: string
} = {}) {
  const [result, set] = useState(''),
    [open, show] = useState(false)
  useEffect(() => {
    if (!dialog || !shortcuts) return
    function toggle(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !event.repeat) {
        event.preventDefault()
        show((previous) => !previous)
      }
    }
    document.addEventListener('keydown', toggle)
    return () => document.removeEventListener('keydown', toggle)
  }, [dialog, shortcuts])
  const palette = (
    <Command
      {...options}
      placeholder={placeholder}
      emptyText={emptyText}
      shortcuts={shortcuts}
      commands={['New project', 'Open file', 'Settings'].map((label, i) => ({
        label,
        value: label,
        shortcut: 'Alt+' + (i + 1),
        group: grouped ? (i < 2 ? 'Workspace' : 'Preferences') : '',
        run: () => {
          set(label)
          show(false)
        },
      }))}
    />
  )
  return (
    <div>
      {dialog ? (
        <Dialog open={open} onOpenChange={show}>
          <DialogTrigger>Open commands{shortcuts ? ' · Ctrl / ⌘ K' : ''}</DialogTrigger>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Commands</DialogTitle>
            {palette}
          </DialogContent>
        </Dialog>
      ) : (
        palette
      )}
      <output>{result}</output>
    </div>
  )
}
