import type { Meta, StoryObj } from '@storybook/react-vite'
import { motionControls } from '../../lib/motion.example'
import { SwitchExample } from './switch.example'
const meta = {
  title: 'Forms/Switch',
  component: SwitchExample,
  args: { motion: false, motionVisible: true, motionDuration: 320 },
  argTypes: { ...motionControls, motionVisible: { control: 'boolean' } },
  parameters: { docs: { description: { component: 'Turns a setting on or off.' } } },
} satisfies Meta<typeof SwitchExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
export const Animated: StoryObj<typeof meta> = { args: { motion: 'slide-up', exitMotion: 'fade' } }
