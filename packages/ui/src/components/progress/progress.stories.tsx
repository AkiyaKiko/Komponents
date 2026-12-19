import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressExample } from './progress.example'
const meta = {
  title: 'Feedback/Progress',
  component: ProgressExample,
  parameters: {
    docs: {
      description: {
        component:
          'Set value and max to report progress. Set a radius in pixels, a sweep in degrees and a direction. Angles wrap every 360 degrees. Fill effects respect reduced motion.',
      },
    },
  },
  args: {
    value: 65,
    max: 100,
    showValue: true,
    shape: 'line',
    radius: 64,
    angle: 360,
    direction: 'clockwise',
    thickness: 9,
    effect: 'shimmer',
    cycleDuration: 1600,
  },
  argTypes: {
    shape: { control: 'select', options: ['line', 'circle', 'semicircle'] },
    effect: { control: 'select', options: ['none', 'flow', 'shimmer', 'fluid'] },
    radius: { control: { type: 'range', min: 8, max: 200 } },
    angle: { control: { type: 'range', min: 0, max: 360 } },
    direction: { control: 'select', options: ['clockwise', 'counterclockwise'] },
  },
} satisfies Meta<typeof ProgressExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Flow: Story = { args: { effect: 'flow' } }
export const Fluid: Story = { args: { effect: 'fluid', thickness: 18 } }
export const Circle: Story = { args: { shape: 'circle' } }
export const Half: Story = { args: { shape: 'semicircle' } }
export const Gauge: Story = {
  args: { shape: 'circle', angle: 240, direction: 'counterclockwise', effect: 'flow' },
}
