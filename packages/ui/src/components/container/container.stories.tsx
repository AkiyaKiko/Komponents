import type { Meta, StoryObj } from '@storybook/react-vite'

import { Container } from './container'

const meta = {
  title: 'Layout/Container',
  component: Container,
  args: { size: 'sm', gutter: 'md', children: 'The container keeps your content centered.' },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg', 'full'] },
    gutter: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Container>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const FullWidth: Story = { args: { size: 'full' } }
