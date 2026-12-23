import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResizablePanelsExample } from './resizable-panels.example'
const meta = {
  title: 'Layout/ResizablePanels',
  component: ResizablePanelsExample,
  args: {
    vertical: false,
    initialSize: 40,
    minSize: 15,
    maxSize: 80,
    collapsible: true,
    persist: false,
    first: 'Files',
    second: 'Editor',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Resize two panes with a pointer or arrow keys. Double-click the divider to collapse.',
      },
    },
  },
} satisfies Meta<typeof ResizablePanelsExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
