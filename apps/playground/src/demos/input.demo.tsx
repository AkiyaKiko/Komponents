import { Input } from '@komponents/ui'
import { TextCursorInput } from 'lucide-react'
import { defineDemo } from '../registry/types'
import { attributes, disabledControl, sizeControl, snippet } from './common'

export const input = defineDemo({
  id: 'input',
  title: 'Input',
  category: 'Forms',
  icon: TextCursorInput,
  description: 'Accepts a single line of text from the user.',
  controls: {
    placeholder: {
      type: 'text',
      label: 'Placeholder',
      description: 'Text shown when the field is empty.',
    },
    type: {
      type: 'select',
      label: 'Type',
      options: ['text', 'email', 'password', 'search'],
      description: 'The native input type.',
    },
    size: sizeControl,
    disabled: disabledControl,
    'aria-invalid': {
      type: 'boolean',
      label: 'Invalid',
      description: 'Marks the value as invalid for assistive technology.',
    },
  },
  defaults: {
    placeholder: 'Enter your email',
    type: 'email',
    size: 'md',
    disabled: false,
    'aria-invalid': false,
  },
  preview: (props, options) => (
    <div style={{ width: 'min(300px, 100%)' }}>
      <Input aria-label="Example field" {...props} {...options} />
    </div>
  ),
  code: (props) =>
    snippet(
      'Input',
      '<Input\n  aria-label="Example field"\n  ' + attributes(props).trim() + '\n/>',
    ),
})
