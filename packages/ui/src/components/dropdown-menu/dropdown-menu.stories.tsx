import type { Meta, StoryObj } from '@storybook/react-vite'
import { DropdownMenu } from './dropdown-menu'
import { DropdownMenuExample } from './dropdown-menu.example'
const meta = {
  title: 'Overlays/DropdownMenu',
  component: DropdownMenu,
  parameters: {
    docs: { description: { component: 'Opens a menu of keyboard-accessible actions.' } },
  },
} satisfies Meta<typeof DropdownMenu>
export default meta
export const Default: StoryObj = { render: () => <DropdownMenuExample /> }
