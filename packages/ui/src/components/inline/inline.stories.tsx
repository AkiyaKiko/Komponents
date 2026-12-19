import type { Meta, StoryObj } from '@storybook/react-vite'
import { Inline } from './inline'
import { InlineExample } from './inline.example'
const meta = {
  title: 'Layout/Inline',
  component: Inline,
  parameters: { docs: { description: { component: 'Wraps items in a horizontal row.' } } },
} satisfies Meta<typeof Inline>
export default meta
export const Default: StoryObj = { render: () => <InlineExample /> }
