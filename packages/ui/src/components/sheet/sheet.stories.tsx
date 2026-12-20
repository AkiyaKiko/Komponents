import { dialogLayoutDefaults, dialogLayoutArgs } from '../../lib/dialog-layout.example'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SheetExample } from './sheet.example'
const meta = {
  title: 'Overlays/Sheet',
  component: SheetExample,
  parameters: {
    docs: {
      description: {
        component:
          'Choose an edge for the details panel. Configure the header and footer independently with the same layout props as Container.',
      },
    },
  },
  args: { ...dialogLayoutDefaults, side: 'right', motion: 'slide-left' },
  argTypes: {
    ...dialogLayoutArgs,
    side: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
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
} satisfies Meta<typeof SheetExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Bottom: Story = { args: { side: 'bottom', motion: 'slide-up' } }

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
