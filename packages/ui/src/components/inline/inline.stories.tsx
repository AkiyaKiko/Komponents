import type { Meta, StoryObj } from '@storybook/react-vite'
import { InlineExample } from './inline.example'
const meta = {
  title: 'Layout/Inline',
  component: InlineExample,
  parameters: {
    docs: {
      description: {
        component: 'Wrap related elements with configurable alignment, direction and spacing.',
      },
    },
  },
  args: {
    direction: 'horizontal',
    align: 'center',
    justify: 'between',
    gap: 'md',
    textAlign: 'left',
  },
  argTypes: {
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
    direction: { control: 'select', options: ['vertical', 'horizontal'] },
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between', 'around', 'evenly'],
    },
    textAlign: { control: 'select', options: ['left', 'center', 'right'] },
    gap: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof InlineExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Vertical: Story = { args: { direction: 'vertical' } }
