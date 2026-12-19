import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sheet } from './sheet'
import { SheetExample } from './sheet.example'
const meta = {
  title: 'Overlays/Sheet',
  component: Sheet,
  parameters: { docs: { description: { component: 'Opens a side panel for secondary tasks.' } } },
} satisfies Meta<typeof Sheet>
export default meta
export const Default: StoryObj = { render: () => <SheetExample /> }
