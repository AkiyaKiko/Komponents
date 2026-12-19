import type { Props } from '../registry/types'

export const sizeControl = {
  label: 'Size',
  type: 'select',
  options: ['sm', 'md', 'lg'],
  segmented: true,
  description: 'Sets the height, padding and font size.',
} as const

export const disabledControl = {
  label: 'Disabled',
  type: 'boolean',
  description: 'Prevents focus and interaction.',
} as const

export const gapControl = {
  label: 'Gap',
  type: 'select',
  options: ['none', 'sm', 'md', 'lg'],
  description: 'Sets the space between children.',
} as const

// Use literal JSX only for simple text. Special characters stay inside JS strings.
export function child(text: string) {
  return /^[^<>{}&\r\n]+$/.test(text) && text.trim() === text
    ? text
    : '{' + JSON.stringify(text) + '}'
}

export function attributes(props: Props) {
  return Object.entries(props)
    .map(([name, value]) => {
      if (typeof value === 'boolean') return value ? ' ' + name : ''
      const literal = JSON.stringify(value)
      const plain = typeof value === 'string' && !/["&\\\r\n]/.test(value)
      return ' ' + name + '=' + (plain ? literal : '{' + literal + '}')
    })
    .join('')
}

export function snippet(names: string, jsx: string, icon?: string) {
  const imports = names
    .split(', ')
    .map((name) => 'import { ' + name + ' } from "@/components/ui/' + name.toLowerCase() + '"')
  if (icon) imports.push('import { ' + icon + ' } from "lucide-react"')
  return [...imports, '', jsx].join('\n')
}
