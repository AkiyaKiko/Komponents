import { Card } from '@komponents/ui'
import { PanelTop } from 'lucide-react'
import { defineDemo } from '../registry/types'
import { attributes, child, snippet, layoutDefaults, layoutControls } from './common'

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
      options: ['outline', 'elevated', 'muted', 'corners'],
      description: 'Sets the background, border and shadow.',
    },
    ...layoutControls,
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
    ...layoutDefaults,
    variant: 'outline',
    padding: 'md',
  },
  preview: ({ title, description, ...props }, options) => (
    <Card {...props} {...options}>
      <strong>{title}</strong>
      <span>{description}</span>
    </Card>
  ),
  code: ({ title, description, ...props }) =>
    snippet(
      'Card',
      '<Card' +
        attributes(props) +
        '>\n  <strong>' +
        child(title) +
        '</strong>\n  <span>' +
        child(description) +
        '</span>\n</Card>',
    ),
})
