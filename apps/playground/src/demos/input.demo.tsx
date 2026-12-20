import { Input, Field } from '@komponents/ui'
import { TextCursorInput } from 'lucide-react'
import { defineDemo } from '../registry/types'
import { attributes, disabledControl, sizeControl, snippet } from './common'

const inputControls = {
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
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['outline', 'soft', 'underline'],
    description: 'Choose a framed, filled or underlined input.',
  },
  readOnly: {
    type: 'boolean',
    label: 'Read only',
    description: 'Allow selection without editing.',
  },
  required: { type: 'boolean', label: 'Required', description: 'Require a value on submission.' },
  disabled: disabledControl,
  'aria-invalid': {
    type: 'boolean',
    label: 'Invalid',
    description: 'Marks the value as invalid for assistive technology.',
  },
} as const
const inputDefaults = {
  variant: 'outline',
  readOnly: false,
  required: false,
  placeholder: 'Enter your email',
  type: 'email',
  size: 'md',
  disabled: false,
  'aria-invalid': false,
} as const
export const input = defineDemo({
  id: 'input',
  title: 'Input',
  category: 'Forms',
  icon: TextCursorInput,
  description: 'Accepts a single line of text from the user.',
  controls: inputControls,
  defaults: inputDefaults,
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

export const field = defineDemo({
  id: 'field',
  title: 'Field',
  category: 'Forms',
  icon: TextCursorInput,
  description: 'Configure the input, label and help text. An error takes priority over the hint.',
  controls: {
    label: { type: 'text', label: 'Label', description: 'Accessible name for the field.' },
    hint: { type: 'text', label: 'Hint', description: 'Supporting text below the input.' },
    error: {
      type: 'text',
      label: 'Error message',
      description: 'Replaces the hint and marks the input invalid.',
    },
    ...inputControls,
  },
  defaults: { label: 'Email', hint: 'Used for notifications.', error: '', ...inputDefaults },
  preview: (props, options) => <Field {...props} {...options} />,
  code: (props) => snippet('Field', '<Field' + attributes(props) + ' />'),
})
