import type { Meta, StoryObj } from '@storybook/react-vite'
import { Slider } from './slider'
import { SliderExample } from './slider.example'
const meta = {
  title: 'Forms/Slider',
  component: Slider,
  parameters: { docs: { description: { component: 'Adjusts one or more values along a range.' } } },
} satisfies Meta<typeof Slider>
export default meta
export const Default: StoryObj<typeof meta> = {
  args: { defaultValue: [40], max: 100, showValue: true },
  render: (args) => <SliderExample {...args} />,
}

export const Range: StoryObj<typeof meta> = {
  args: { min: 0, max: 100, defaultValue: [25, 75], labels: ['From', 'To'] },
  render: (args) => <SliderExample {...args} />,
}
export const Vertical: StoryObj<typeof meta> = {
  args: { orientation: 'vertical', defaultValue: [55] },
  render: (args) => <SliderExample {...args} />,
}
