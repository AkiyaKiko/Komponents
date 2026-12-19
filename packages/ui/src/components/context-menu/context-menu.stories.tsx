import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContextMenu } from './context-menu'
import { ContextMenuExample } from './context-menu.example'
const meta = {
  title: 'Overlays/ContextMenu',
  component: ContextMenu,
  parameters: {
    docs: { description: { component: 'Offers actions on right-click or long press.' } },
  },
} satisfies Meta<typeof ContextMenu>
export default meta
export const Default: StoryObj = { render: () => <ContextMenuExample /> }
