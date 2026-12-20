import type { Meta, StoryObj } from '@storybook/react-vite'
import { NotificationExample } from './notification.example'
const meta = {
  title: 'Feedback/Notification',
  component: NotificationExample,
  argTypes: {
    variant: { control: 'select', options: ['mixed', 'info', 'success', 'warning', 'error'] },
  },
  args: {
    variant: 'mixed',
    position: 'top-right',
    duration: 5000,
    motion: 'slide-left',
    exitMotion: 'fade',
  },
} satisfies Meta<typeof NotificationExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
