import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButtonExample } from './icon-button.example'
const meta = {
  title: 'Actions/IconButton',
  component: IconButtonExample,
  args: { hoverEffect: 'glow', clickEffect: 'bounce', disabled: false },
  argTypes: {
    hoverEffect: { control: 'select', options: ['none', 'lift', 'grow', 'glow', 'shine'] },
    clickEffect: { control: 'select', options: ['none', 'press', 'bounce', 'ripple'] },
  },
  parameters: {
    docs: {
      description: { component: 'Provides a compact action with a required accessible name.' },
    },
  },
} satisfies Meta<typeof IconButtonExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
