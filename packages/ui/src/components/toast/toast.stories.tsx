import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toast } from './toast'
import { ToastExample } from './toast.example'
const meta = {
  title: 'Feedback/Toast',
  component: Toast,
  parameters: {
    docs: { description: { component: 'Announces a temporary message without moving focus.' } },
  },
} satisfies Meta<typeof Toast>
export default meta
export const Default: StoryObj<typeof meta> = {
  args: { duration: 3000 },
  render: (args) => <ToastExample {...args} />,
}
