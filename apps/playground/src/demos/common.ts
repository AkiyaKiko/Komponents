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

export const justifyControl = {
  type: 'select',
  label: 'Justify',
  description: 'Space items along the main axis.',
  options: ['start', 'center', 'end', 'between', 'around', 'evenly'],
} as const
export const alignControl = {
  type: 'select',
  label: 'Align',
  description: 'Place items across the main axis.',
  options: ['start', 'center', 'end', 'stretch'],
} as const
export const layoutControls = {
  direction: {
    type: 'select',
    label: 'Direction',
    description: 'Arrange children along this axis.',
    options: ['vertical', 'horizontal'],
    segmented: true,
  },
  align: alignControl,
  justify: justifyControl,
  gap: gapControl,
  textAlign: {
    type: 'select',
    label: 'Text alignment',
    description: 'Align text within items.',
    options: ['left', 'center', 'right'],
    segmented: true,
  },
} as const
export const layoutDefaults = {
  direction: 'vertical',
  align: 'stretch',
  justify: 'start',
  gap: 'sm',
  textAlign: 'left',
} as const

export const buttonEffectsControls = {
  hoverEffect: {
    type: 'select',
    label: 'Hover effect',
    description: 'Hover or focus the button to preview.',
    options: ['none', 'lift', 'grow', 'glow', 'shine'],
  },
  clickEffect: {
    type: 'select',
    label: 'Click effect',
    description: 'Click or use Enter or Space to preview.',
    options: ['none', 'press', 'bounce', 'ripple'],
  },
} as const
export const buttonEffectsDefaults = { hoverEffect: 'lift', clickEffect: 'ripple' } as const
