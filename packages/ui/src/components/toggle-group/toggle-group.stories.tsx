import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToggleGroupExample } from './toggle-group.example'
const meta = {
  title: 'Actions/ToggleGroup',
  component: ToggleGroupExample,
  parameters: {
    docs: {
      description: {
        component:
          'Single selection stays active unless allowEmpty is enabled. Use the arrow keys to move between items.',
      },
    },
  },
  args: { allowEmpty: false, multiple: false },
  argTypes: {},
} satisfies Meta<typeof ToggleGroupExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Optional: Story = { args: { allowEmpty: true } }
