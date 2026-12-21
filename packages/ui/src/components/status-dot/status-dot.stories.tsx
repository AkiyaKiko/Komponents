import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusDotExample } from './status-dot.example'
import { StatusDot } from './status-dot'
const meta = {
  title: 'Data display/StatusDot',
  component: StatusDotExample,
  args: { variant: 'success', label: 'Connected' },
} satisfies Meta<typeof StatusDotExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Busy: Story = { args: { variant: 'warning', pulse: true, label: 'Syncing' } }
export const Disconnected: Story = {
  render: () => <StatusDot variant="error" ring aria-label="Disconnected" />,
}
