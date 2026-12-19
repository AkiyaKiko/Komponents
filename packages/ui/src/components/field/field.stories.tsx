import type { Meta, StoryObj } from '@storybook/react-vite'
import { motionControls } from '../../lib/motion.example'
import { FieldExample } from './field.example'
const meta = {
  title: 'Forms/Field',
  component: FieldExample,
  args: { motion: false, motionVisible: true, motionDuration: 320 },
  argTypes: { ...motionControls, motionVisible: { control: 'boolean' } },
  parameters: {
    docs: { description: { component: 'Combines a label, help text and validation feedback.' } },
  },
} satisfies Meta<typeof FieldExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
export const Animated: StoryObj<typeof meta> = { args: { motion: 'slide-up', exitMotion: 'fade' } }
