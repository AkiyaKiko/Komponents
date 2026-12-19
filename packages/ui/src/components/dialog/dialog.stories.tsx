import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dialog } from './dialog'
import { DialogExample } from './dialog.example'
const meta = {
  title: 'Overlays/Dialog',
  component: Dialog,
  parameters: { docs: { description: { component: 'Keeps focus within a modal window.' } } },
} satisfies Meta<typeof Dialog>
export default meta
export const Default: StoryObj = { render: () => <DialogExample /> }
