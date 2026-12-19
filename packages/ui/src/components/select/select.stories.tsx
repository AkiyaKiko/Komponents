import type { Meta, StoryObj } from '@storybook/react-vite'
import { motionControls } from '../../lib/motion.example'
import { SelectExample } from './select.example'
const meta = {
  title: 'Forms/Select',
  component: SelectExample,
  parameters: {
    docs: {
      description: {
        component:
          'Use standard option elements, defaultValue and onChange. Browsers that support base-select show a themed picker.',
      },
    },
  },
  args: { defaultValue: 'English', disabled: false, motion: false },
  argTypes: {
    ...motionControls,
    defaultValue: { control: 'select', options: ['English', '中文', '日本語'] },
  },
} satisfies Meta<typeof SelectExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
export const Animated: Story = { args: { motion: 'fade' } }
