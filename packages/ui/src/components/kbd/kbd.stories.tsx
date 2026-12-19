import type { Meta, StoryObj } from '@storybook/react-vite'
import { motionControls } from '../../lib/motion.example'
import { KbdExample } from './kbd.example'
const meta = {
  title: 'Data display/Kbd',
  component: KbdExample,
  args: { motion: false, motionVisible: true, motionDuration: 320 },
  argTypes: { ...motionControls, motionVisible: { control: 'boolean' } },
  parameters: { docs: { description: { component: 'Displays a keyboard shortcut.' } } },
} satisfies Meta<typeof KbdExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
export const Animated: StoryObj<typeof meta> = { args: { motion: 'slide-up', exitMotion: 'fade' } }
