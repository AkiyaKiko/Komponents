import { StatusDot } from '../status-dot/status-dot'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Badge } from './badge'

const meta = {
  title: 'Data display/Badge',
  component: Badge,
  args: { children: 'Published', variant: 'success', size: 'sm' },
  argTypes: {
    appearance: { control: 'select', options: ['soft', 'solid', 'outline'] },
    shape: { control: 'select', options: ['rounded', 'pill'] },
    variant: {
      control: 'select',
      options: ['neutral', 'primary', 'success', 'warning', 'info', 'destructive'],
    },
    size: { control: 'select', options: ['xs', 'sm', 'md'] },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {(['neutral', 'primary', 'success', 'warning', 'info', 'destructive'] as const).map(
        (variant) => (
          <Badge {...args} key={variant} variant={variant}>
            {variant}
          </Badge>
        ),
      )}
    </div>
  ),
}

export const Compact: Story = {
  render: () => (
    <Badge size="xs" shape="pill" variant="success">
      <StatusDot variant="success" />
      Connected
    </Badge>
  ),
}
export const Solid: Story = { ...Variants, args: { appearance: 'solid' } }
export const Outline: Story = { ...Variants, args: { appearance: 'outline' } }
