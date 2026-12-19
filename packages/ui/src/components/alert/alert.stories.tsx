import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlertExample } from './alert.example'
const meta = {
  title: 'Feedback/Alert',
  component: AlertExample,
  parameters: {
    docs: {
      description: {
        component: 'Pick a tone for the message. Destructive alerts use an assertive live region.',
      },
    },
  },
  args: { variant: 'info' },
  argTypes: {
    variant: { control: 'select', options: ['info', 'success', 'warning', 'destructive'] },
  },
} satisfies Meta<typeof AlertExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Success: Story = { args: { variant: 'success' } }
export const Warning: Story = { args: { variant: 'warning' } }
export const Destructive: Story = { args: { variant: 'destructive' } }
