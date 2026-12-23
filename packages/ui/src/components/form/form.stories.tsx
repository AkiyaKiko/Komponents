import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormExample } from './form.example'
const meta = {
  title: 'Forms/Form',
  component: FormExample,
  args: {
    required: true,
    live: true,
    label: 'Email',
    submitLabel: 'Subscribe',
    disabled: false,
    reject: false,
  },
  parameters: {
    docs: {
      description: {
        component: 'Manage field values, validate input and announce errors before submission.',
      },
    },
  },
} satisfies Meta<typeof FormExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
