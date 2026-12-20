import { dialogLayoutDefaults, dialogLayoutArgs } from '../../lib/dialog-layout.example'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DialogExample } from './dialog.example'
const meta = {
  title: 'Overlays/Dialog',
  component: DialogExample,
  parameters: {
    docs: {
      description: {
        component:
          'Position the dialog relative to the viewport. Escape closes it and restores focus. Configure the header and footer independently with the same layout props as Container.',
      },
    },
  },
  args: { ...dialogLayoutDefaults, position: 'center', motion: 'zoom' },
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
} satisfies Meta<typeof DialogExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const TopLeft: Story = { args: { position: 'top-left' } }
export const Bottom: Story = { args: { position: 'bottom' } }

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
