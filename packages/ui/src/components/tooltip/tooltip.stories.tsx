import type { Meta, StoryObj } from '@storybook/react-vite'
import { TooltipExample } from './tooltip.example'
const meta = {
  title: 'Overlays/Tooltip',
  component: TooltipExample,
  parameters: {
    docs: {
      description: {
        component:
          'Set the hover delay in milliseconds. Choose a preferred side and alignment. The panel can flip to stay inside the viewport.',
      },
    },
  },
  args: {
    side: 'top',
    align: 'center',
    arrow: true,
    sideOffset: 6,
    motion: 'fade',
    delayDuration: 200,
  },
  argTypes: {
    side: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    align: { control: 'select', options: ['start', 'center', 'end'] },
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
} satisfies Meta<typeof TooltipExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Right: Story = { args: { side: 'right' } }
export const WithoutArrow: Story = { args: { arrow: false } }
