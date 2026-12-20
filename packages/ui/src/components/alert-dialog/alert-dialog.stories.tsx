import { dialogLayoutDefaults, dialogLayoutArgs } from '../../lib/dialog-layout.example'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlertDialogExample } from './alert-dialog.example'
const meta = {
  title: 'Overlays/AlertDialog',
  component: AlertDialogExample,
  parameters: {
    docs: {
      description: {
        component:
          'Choose where a confirmation appears in the viewport. Configure the header and footer independently with the same layout props as Container.',
      },
    },
  },
  args: { ...dialogLayoutDefaults, position: 'center', motion: 'fade' },
  argTypes: {
    ...dialogLayoutArgs,
    position: {
      control: 'select',
      options: [
        'center',
        'top',
        'bottom',
        'left',
        'right',
        'top-left',
        'top-right',
        'bottom-left',
        'bottom-right',
      ],
    },
    motion: {
      control: 'select',
      options: [
        'fade',
        'zoom',
        'slide-up',
        'slide-down',
        'slide-left',
        'slide-right',
        'overshoot',
        'bounce',
      ],
    },
  },
} satisfies Meta<typeof AlertDialogExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Top: Story = { args: { position: 'top' } }

export const StackedActions: Story = {
  args: {
    textAlign: 'center',
    buttonDirection: 'vertical',
    buttonAlign: 'stretch',
    buttonGap: 'md',
  },
}

export const CustomButtons: Story = {
  args: {
    triggerButton: { variant: 'corners', hoverEffect: 'lift' },
    secondaryButton: { variant: 'ghost', size: 'sm' },
    primaryButton: { variant: 'soft', clickEffect: 'ripple' },
  },
}
