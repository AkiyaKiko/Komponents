import type { Meta, StoryObj } from '@storybook/react-vite'

import { Card } from './card'

const meta = {
  title: 'Data display/Card',
  component: Card,
  args: { variant: 'outline', padding: 'md', children: 'Project overview' },
  argTypes: {
    variant: { control: 'select', options: ['outline', 'elevated', 'muted'] },
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Elevated: Story = { args: { variant: 'elevated' } }
export const Muted: Story = { args: { variant: 'muted' } }
