import type { Meta, StoryObj } from '@storybook/react-vite'
import { motionControls } from '../../lib/motion.example'
import { FieldExample } from './field.example'
const meta = {
  title: 'Forms/Field',
  component: FieldExample,
  args: {
    label: 'Email',
    hint: 'Used for notifications.',
    error: '',
    placeholder: 'Enter your email',
    type: 'email',
    size: 'md',
    variant: 'outline',
    disabled: false,
    readOnly: false,
    required: false,
    'aria-invalid': false,
    motion: false,
    motionVisible: true,
    motionDuration: 320,
  },
  argTypes: {
    ...motionControls,
    variant: { control: 'select', options: ['outline', 'soft', 'underline'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    type: { control: 'select', options: ['text', 'email', 'password', 'search'] },
    motionVisible: { control: 'boolean' },
  },
  parameters: {
    docs: { description: { component: 'Combines a label, help text and validation feedback.' } },
  },
} satisfies Meta<typeof FieldExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
export const Animated: StoryObj<typeof meta> = { args: { motion: 'slide-up', exitMotion: 'fade' } }

export const Invalid: StoryObj<typeof meta> = {
  args: { error: 'Enter a valid email.', defaultValue: 'alex' },
}
export const Soft: StoryObj<typeof meta> = { args: { variant: 'soft' } }
