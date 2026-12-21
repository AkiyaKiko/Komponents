import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyExample } from './empty.example'

const meta = {
  title: 'Feedback/Empty',
  component: EmptyExample,
  args: { size: 'default' },
} satisfies Meta<typeof EmptyExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const NoMembers: Story = {
  args: {
    size: 'compact',
    title: 'No members online',
    description: null,
    showIcon: false,
    showAction: false,
  },
}
export const NoLogs: Story = {
  args: {
    title: 'No logs',
    layout: 'horizontal',
    showAction: false,
    description: 'Events will appear here.',
    align: 'start',
  },
}
