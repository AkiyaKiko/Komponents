import type { Meta, StoryObj } from '@storybook/react-vite'

import { Card } from '../card/card'
import { Stack } from './stack'

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  args: { direction: 'vertical', align: 'stretch', gap: 'md' },
  argTypes: {
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between', 'around', 'evenly'],
    },

    direction: { control: 'select', options: ['horizontal', 'vertical'] },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
    gap: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
  render: (args) => (
    <Stack {...args}>
      {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((item) => (
        <Card variant="muted" padding="sm" key={item}>
          {item}
        </Card>
      ))}
    </Stack>
  ),
} satisfies Meta<typeof Stack>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Horizontal: Story = { args: { direction: 'horizontal' } }
