import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './checkbox'
import { CheckboxExample } from './checkbox.example'
const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  parameters: {
    docs: { description: { component: 'Toggles a value with an optional indeterminate state.' } },
  },
} satisfies Meta<typeof Checkbox>
export default meta
export const Default: StoryObj = { render: () => <CheckboxExample /> }
