import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScrollArea } from './scroll-area'
import { ScrollAreaExample } from './scroll-area.example'
const meta = {
  title: 'Layout/ScrollArea',
  component: ScrollArea,
  parameters: { docs: { description: { component: 'Keeps a long list within a bounded area.' } } },
} satisfies Meta<typeof ScrollArea>
export default meta
export const Default: StoryObj = { render: () => <ScrollAreaExample /> }
