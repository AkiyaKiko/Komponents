import type { Meta, StoryObj } from '@storybook/react-vite'

import { Card } from './card'

const meta = {
  title: 'Data display/Card',
  component: Card,
  args: { variant: 'outline', padding: 'md', children: 'Project overview' },
  argTypes: {
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between', 'around', 'evenly'],
    },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
    direction: { control: 'select', options: ['vertical', 'horizontal'] },
    gap: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    textAlign: { control: 'select', options: ['left', 'center', 'right'] },
    variant: { control: 'select', options: ['outline', 'elevated', 'muted', 'corners'] },
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Elevated: Story = { args: { variant: 'elevated' } }
export const Muted: Story = { args: { variant: 'muted' } }

export const Layout: Story = {
  args: {
    direction: 'horizontal',
    align: 'center',
    justify: 'between',
    gap: 'lg',
    style: { width: 'min(420px,100%)' },
    children: (
      <>
        <strong>Overview</strong>
        <span>Last updated today</span>
      </>
    ),
  },
}

export const Corners: Story = { args: { variant: 'corners' } }
