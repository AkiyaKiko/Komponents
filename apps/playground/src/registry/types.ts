import type { MotionProps } from '@komponents/ui'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type Option = string | number
type Control = {
  group?: string
  label: string
  description: string
} & (
  | { type: 'boolean' }
  | { type: 'text' }
  | { type: 'number'; min: number; max?: number; step?: number; rangeLabel?: string }
  | { type: 'select'; options: readonly Option[]; segmented?: boolean }
)
type Controls = Record<string, Control>
type Values<T extends Controls> = {
  [K in keyof T]: T[K] extends { type: 'boolean' }
    ? boolean
    : T[K] extends { type: 'number' }
      ? number
      : T[K] extends { options: readonly (infer O extends Option)[] }
        ? O
        : string
}
export type Props = Record<string, string | number | boolean>
export type Entry = {
  id: string
  title: string
  icon: LucideIcon
  category:
    | 'Actions'
    | 'Data display'
    | 'Forms'
    | 'Layout'
    | 'Navigation'
    | 'Overlays'
    | 'Feedback'
    | 'Media'
  description: string
  buttonSlots?: string[]
  controls: Controls
  defaults: Props
  preview: (props: Props, options: MotionProps) => ReactNode
  code: (props: Props) => string
}

// Keep option literals and default values checked in each demo, even with a mixed registry.
export function defineDemo<const T extends Controls>(
  entry: Omit<Entry, 'controls' | 'defaults' | 'preview' | 'code'> & {
    controls: T
    defaults: Values<T>
    preview: (props: Values<T>, options: MotionProps) => ReactNode
    code: (props: Values<T>) => string
  },
): Entry {
  return {
    ...entry,
    preview: (props, options) => entry.preview(props as Values<T>, options),
    code: (props) => entry.code(props as Values<T>),
  }
}
