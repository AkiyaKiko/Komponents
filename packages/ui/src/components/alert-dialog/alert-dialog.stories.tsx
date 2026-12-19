import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlertDialog } from './alert-dialog'
import { AlertDialogExample } from './alert-dialog.example'
const meta = {
  title: 'Overlays/AlertDialog',
  component: AlertDialog,
  parameters: { docs: { description: { component: 'Asks for confirmation before continuing.' } } },
} satisfies Meta<typeof AlertDialog>
export default meta
export const Default: StoryObj = { render: () => <AlertDialogExample /> }
