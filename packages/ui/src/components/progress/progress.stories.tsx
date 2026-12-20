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
    valuePosition: 'bubble',
    valueFormat: 'percent',
    shape: 'line',
    radius: 64,
    angle: 360,
    direction: 'clockwise',
    thickness: 9,
    effect: 'shimmer',
    cycleDuration: 1600,
  },
  argTypes: {
    valuePosition: {
      if: { arg: 'showValue', truthy: true },
      control: 'select',
      options: ['bubble', 'center', 'top', 'bottom', 'left', 'right'],
      description:
        'Center for gauges, left and right for lines. Both support bubble, top and bottom.',
    },
    valueFormat: { control: 'select', options: ['percent', 'fraction', 'number'] },
    shape: { control: 'select', options: ['line', 'gauge'] },
    effect: { control: 'select', options: ['none', 'flow', 'shimmer', 'fluid'] },
    thickness: { control: { type: 'range', min: 1, max: 48 } },
    radius: { if: { arg: 'shape', eq: 'gauge' }, control: { type: 'range', min: 8, max: 200 } },
    angle: { if: { arg: 'shape', eq: 'gauge' }, control: { type: 'range', min: 0, max: 360 } },
    direction: {
      if: { arg: 'shape', eq: 'gauge' },
      control: 'select',
      options: ['clockwise', 'counterclockwise'],
    },
  },
} satisfies Meta<typeof ProgressExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Flow: Story = { args: { effect: 'flow' } }
export const Fluid: Story = { args: { effect: 'fluid', thickness: 18 } }
export const Gauge: Story = {
  args: {
    shape: 'gauge',
    angle: 240,
    valuePosition: 'center',
    direction: 'counterclockwise',
    effect: 'flow',
  },
}
export const Quarter: Story = { args: { shape: 'gauge', angle: 90 } }
export const Half: Story = { args: { shape: 'gauge', angle: 180 } }
export const Ring: Story = { args: { shape: 'gauge', angle: 360 } }

export const SideLabel: Story = { args: { valuePosition: 'right' } }
