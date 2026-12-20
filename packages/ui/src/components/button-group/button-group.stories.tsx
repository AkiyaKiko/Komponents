import type { Meta, StoryObj } from '@storybook/react-vite'
import { ButtonGroupExample } from './button-group.example'
const meta = {
  title: 'Actions/ButtonGroup',
  component: ButtonGroupExample,
  args: { initialView: 'list', disabled: false, vertical: false },
  argTypes: { initialView: { control: 'select', options: ['list', 'grid'] } },
  parameters: {
    docs: { description: { component: 'Groups related actions in a compact toolbar.' } },
  },
} satisfies Meta<typeof ButtonGroupExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
