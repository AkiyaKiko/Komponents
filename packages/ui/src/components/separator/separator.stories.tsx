import type { Meta, StoryObj } from '@storybook/react-vite'
import { Separator } from './separator'
import { SeparatorExample } from './separator.example'
const meta = {
  title: 'Layout/Separator',
  component: Separator,
  parameters: {
    docs: { description: { component: 'Divides related sections horizontally or vertically.' } },
  },
} satisfies Meta<typeof Separator>
export default meta
export const Default: StoryObj = { render: () => <SeparatorExample /> }
