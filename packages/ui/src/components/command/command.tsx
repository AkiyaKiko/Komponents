'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { useEffect, useRef } from 'react'
import { Combobox, type Choice } from '../combobox/combobox.js'
export type CommandItem = Choice & { run: () => void }
export type CommandProps = MotionProps &
  Pick<ComponentProps<'div'>, 'className'> & {
    commands: CommandItem[]
    placeholder?: string
    emptyText?: string
    shortcuts?: boolean
  }
export function Command({
  commands,
  placeholder = 'Search commands',
  emptyText,
  shortcuts = true,
  className,
  ...motion
}: CommandProps) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!shortcuts) return
    function key(e: KeyboardEvent) {
      if (
        e.defaultPrevented ||
        e.repeat ||
        e.isComposing ||
        !root.current?.contains(document.activeElement)
      )
        return
      const chord = [
        e.ctrlKey && 'ctrl',
        e.metaKey && 'meta',
        e.altKey && 'alt',
        e.shiftKey && 'shift',
        e.key.toLowerCase(),
      ]
        .filter(Boolean)
        .join('+')
      const item = commands.find((c) => !c.disabled && c.shortcut?.toLowerCase() === chord)
      if (item) {
        e.preventDefault()
        item.run()
      }
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [commands, shortcuts])
  return (
    <div
      ref={root}
      {...motionProps(motion)}
      className={cn(
        'komponents rounded-lg border border-solid border-border bg-card p-2 max-w-full box-border',
        className,
      )}
    >
      <Combobox
        className="w-full min-w-0"
        inline
        items={commands.map((c) => ({ ...c, shortcut: shortcuts ? c.shortcut : undefined }))}
        placeholder={placeholder}
        emptyText={emptyText}
        value={[]}
        onValueChange={(v) => commands.find((c) => c.value === v[0])?.run()}
      />
    </div>
  )
}
