import type { Meta, StoryObj } from '@storybook/react-vite'
import { motionControls } from '../../lib/motion.example'
import { TabsExample } from './tabs.example'
const meta = {
  title: 'Navigation/Tabs',
  component: TabsExample,
  parameters: {
    docs: {
      description: {
        component:
          'Use the arrow keys to switch views. Panels share a grid cell and reserve the largest size. Set stableSize={false} on Tabs to unmount inactive panels.',
      },
    },
  },
  args: {
    stableSize: true,
    activationMode: 'automatic',
    orientation: 'horizontal',
    loop: true,
    motion: 'slide-left',
    exitMotion: 'slide-right',
    motionDuration: 360,
  },
  argTypes: {
    ...motionControls,
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    activationMode: { control: 'select', options: ['automatic', 'manual'] },
  },
} satisfies Meta<typeof TabsExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const WithoutMotion: Story = { args: { motion: false } }
