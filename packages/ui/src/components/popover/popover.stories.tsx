import type { Meta, StoryObj } from '@storybook/react-vite'
import { PopoverExample } from './popover.example'
const meta = {
  title: 'Overlays/Popover',
  component: PopoverExample,
  parameters: {
    docs: {
      description: {
        component:
          'Choose a preferred side and alignment. The panel can flip to stay inside the viewport.',
      },
    },
  },
  args: { side: 'bottom', align: 'center', arrow: true, sideOffset: 6, motion: 'fade' },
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
} satisfies Meta<typeof PopoverExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Right: Story = { args: { side: 'right' } }
export const WithoutArrow: Story = { args: { arrow: false } }
