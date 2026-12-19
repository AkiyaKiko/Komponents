import { Card, Stack } from '@komponents/ui'
import { PanelTop } from 'lucide-react'
import { defineDemo } from '../registry/types'
import { attributes, child, snippet } from './common'

export const card = defineDemo({
  id: 'card',
  title: 'Card',
  category: 'Data display',
  icon: PanelTop,
  description: 'Groups related content and actions in a single surface.',
  controls: {
    title: { type: 'text', label: 'Title', description: 'A heading composed inside the card.' },
    description: {
      type: 'text',
      label: 'Description',
      description: 'Supporting text in the card body.',
    },
    variant: {
      type: 'select',
      label: 'Variant',
      options: ['outline', 'elevated', 'muted'],
      description: 'Sets the background, border and shadow.',
    },
    padding: {
      type: 'select',
      label: 'Padding',
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Sets inner spacing.',
    },
  },
  defaults: {
    title: 'Project overview',
    description: 'A personal component library for React.',
    variant: 'outline',
    padding: 'md',
  },
  preview: ({ title, description, ...props }, options) => (
    <Card {...props} {...options}>
      <Stack gap="sm">
        <strong>{title}</strong>
        <span>{description}</span>
      </Stack>
    </Card>
  ),
  code: ({ title, description, ...props }) =>
    snippet(
      'Card, Stack',
      '<Card' +
        attributes(props) +
        '>\n  <Stack gap="sm">\n    <strong>' +
        child(title) +
        '</strong>\n    <span>' +
        child(description) +
        '</span>\n  </Stack>\n</Card>',
    ),
})
