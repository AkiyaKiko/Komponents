import { Button } from '@komponents/ui'
import { ArrowRight, Download, Heart, Mail, MousePointerClick, Plus } from 'lucide-react'
import { defineDemo } from '../registry/types'
import { attributes, child, disabledControl, sizeControl, snippet } from './common'

export const icons = { Plus, ArrowRight, Download, Heart, Mail }

export const button = defineDemo({
  id: 'button',
  title: 'Button',
  category: 'Actions',
  icon: MousePointerClick,
  description: 'Triggers an action when clicked or pressed.',
  controls: {
    label: { type: 'text', label: 'Label', description: 'Text passed as the button’s children.' },
    variant: {
      type: 'select',
      label: 'Variant',
      options: ['primary', 'secondary', 'outline', 'ghost', 'destructive', 'link'],
      description: 'Sets the visual emphasis of the action.',
    },
    size: sizeControl,
    icon: {
      type: 'select',
      label: 'Icon',
      options: ['None', 'Plus', 'ArrowRight', 'Download', 'Heart', 'Mail'],
      description: 'An optional icon composed inside the button.',
    },
    disabled: disabledControl,
    loading: {
      type: 'boolean',
      label: 'Loading',
      description: 'Shows a spinner and prevents repeated clicks.',
    },
  },
  defaults: {
    label: 'Create project',
    variant: 'primary',
    size: 'md',
    icon: 'Plus',
    disabled: false,
    loading: false,
  },
  preview: ({ label, icon, ...props }, options) => {
    const Icon = icon === 'None' || props.loading ? null : icons[icon]
    return (
      <Button {...props} {...options} aria-label={label.trim() ? undefined : 'Action'}>
        {Icon && <Icon size={18} aria-hidden />}
        {label}
      </Button>
    )
  },
  code: ({ label, icon, ...props }) => {
    const name = icon === 'None' || props.loading ? undefined : icon
    const fallback = label.trim() ? '' : ' aria-label="Action"'
    return snippet(
      'Button',
      '<Button' +
        attributes(props) +
        fallback +
        '>\n' +
        (name ? '  <' + name + ' size={18} aria-hidden />\n' : '') +
        '  ' +
        child(label) +
        '\n</Button>',
      name,
    )
  },
})
