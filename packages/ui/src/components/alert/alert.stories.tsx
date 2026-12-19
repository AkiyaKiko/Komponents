import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from './alert'
import { AlertExample } from './alert.example'
const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  parameters: { docs: { description: { component: 'Presents an inline status or warning.' } } },
} satisfies Meta<typeof Alert>
export default meta
export const Default: StoryObj = { render: () => <AlertExample /> }
