import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScrollAreaExample } from './scroll-area.example'
const meta = {
  title: 'Layout/ScrollArea',
  component: ScrollAreaExample,
  args: { height: 192, scrollbar: 'auto' },
  argTypes: { scrollbar: { control: 'select', options: ['auto', 'always', 'hover', 'scroll'] } },
  parameters: { docs: { description: { component: 'Keeps a long list within a bounded area.' } } },
} satisfies Meta<typeof ScrollAreaExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
