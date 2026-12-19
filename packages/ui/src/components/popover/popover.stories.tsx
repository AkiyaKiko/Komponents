import type { Meta, StoryObj } from '@storybook/react-vite'
import { Popover } from './popover'
import { PopoverExample } from './popover.example'
const meta = {
  title: 'Overlays/Popover',
  component: Popover,
  parameters: {
    docs: { description: { component: 'Displays contextual content beside a trigger.' } },
  },
} satisfies Meta<typeof Popover>
export default meta
export const Default: StoryObj = { render: () => <PopoverExample /> }
