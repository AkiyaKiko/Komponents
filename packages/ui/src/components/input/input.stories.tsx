import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input } from './input'

const meta = {
  title: 'Forms/Input',
  component: Input,
  args: {
    'aria-label': 'Email',
    placeholder: 'name@example.com',
    type: 'email',
    size: 'md',
    disabled: false,
    'aria-invalid': false,
  },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: 'incomplete' } }
