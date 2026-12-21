import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus, Settings } from 'lucide-react'

import { Button } from './button'

const meta = {
  title: 'Actions/Button',
  component: Button,
  args: {
    children: 'Create project',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    hoverEffect: 'lift',
    clickEffect: 'ripple',
  },
  argTypes: {
    hoverEffect: { control: 'select', options: ['none', 'lift', 'grow', 'glow', 'shine'] },
    clickEffect: { control: 'select', options: ['none', 'press', 'bounce', 'ripple'] },
    variant: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'outline',
        'ghost',
        'destructive',
        'link',
        'corners',
        'soft',
      ],
    },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'icon'] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      {(
        [
          'primary',
          'secondary',
          'outline',
          'ghost',
          'destructive',
          'link',
          'corners',
          'soft',
        ] as const
      ).map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
}
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Button {...args} key={size} size={size} />
      ))}
      <Button {...args} size="icon" aria-label="Settings">
        <Settings aria-hidden size={18} />
      </Button>
    </div>
  ),
}
export const Disabled: Story = { args: { disabled: true } }
export const Loading: Story = { args: { loading: true } }
export const WithIcon: Story = {
  render: ({ children, ...args }) => (
    <Button {...args}>
      <Plus aria-hidden size={18} />
      {children}
    </Button>
  ),
}

export const Corners: Story = {
  args: { variant: 'corners', clickEffect: 'bounce', hoverEffect: 'glow' },
}
export const Soft: Story = { args: { variant: 'soft', clickEffect: 'press', hoverEffect: 'grow' } }

export const Link: Story = {
  render: (args) => (
    <Button {...args} asChild>
      <a href="#home">Home</a>
    </Button>
  ),
}
export const BusyLink: Story = { ...Link, args: { loading: true } }
