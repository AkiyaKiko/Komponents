import { Badge } from '@komponents/ui'
import { Tag } from 'lucide-react'
import { defineDemo } from '../registry/types'
import { attributes, child, snippet } from './common'

export const badge = defineDemo({
  id: 'badge',
  title: 'Badge',
  category: 'Data display',
  icon: Tag,
  description: 'Highlights a short status, category or count.',
  controls: {
    label: { type: 'text', label: 'Label', description: 'The short text shown inside the badge.' },
    variant: {
      type: 'select',
      label: 'Variant',
      options: ['neutral', 'primary', 'success', 'warning', 'info', 'destructive'],
      description: 'Communicates the meaning of the status.',
    },
    shape: {
      type: 'select',
      label: 'Shape',
      options: ['rounded', 'pill'],
      description: 'Corner shape.',
    },
    appearance: {
      type: 'select',
      label: 'Appearance',
      options: ['soft', 'outline', 'solid'],
      description: 'Emphasis.',
    },
    size: {
      type: 'select',
      label: 'Size',
      options: ['xs', 'sm', 'md'],
      segmented: true,
      description: 'Controls padding and font size.',
    },
  },
  defaults: {
    shape: 'rounded',
    appearance: 'soft',
    label: 'Published',
    variant: 'success',
    size: 'md',
  },
  preview: ({ label, ...props }, options) => (
    <Badge {...props} {...options}>
      {label}
    </Badge>
  ),
  code: ({ label, ...props }) =>
    snippet('Badge', '<Badge' + attributes(props) + '>' + child(label) + '</Badge>'),
})
