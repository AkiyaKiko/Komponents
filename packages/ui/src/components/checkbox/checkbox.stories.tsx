import type { Meta, StoryObj } from '@storybook/react-vite'
import { motionControls } from '../../lib/motion.example'
import { CheckboxExample } from './checkbox.example'
const meta = {
  title: 'Forms/Checkbox',
  component: CheckboxExample,
  args: { motion: false, motionVisible: true, motionDuration: 320 },
  argTypes: { ...motionControls, motionVisible: { control: 'boolean' } },
  parameters: {
    docs: { description: { component: 'Toggles a value with an optional indeterminate state.' } },
  },
} satisfies Meta<typeof CheckboxExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
export const Animated: StoryObj<typeof meta> = { args: { motion: 'slide-up', exitMotion: 'fade' } }

export const Mixed: StoryObj<typeof meta> = { args: { indeterminate: true } }
