import type { Meta, StoryObj } from '@storybook/react-vite'

import { Container } from './container'

const meta = {
  title: 'Layout/Container',
  component: Container,
  args: { size: 'sm', gutter: 'md', children: 'The container keeps your content centered.' },
  argTypes: {
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between', 'around', 'evenly'],
    },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
    direction: { control: 'select', options: ['vertical', 'horizontal'] },
    gap: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    textAlign: { control: 'select', options: ['left', 'center', 'right'] },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'full'] },
    gutter: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Container>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const FullWidth: Story = { args: { size: 'full' } }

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
