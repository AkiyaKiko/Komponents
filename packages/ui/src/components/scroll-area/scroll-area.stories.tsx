import { ScrollArea } from './scroll-area'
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

export const Sidebar: StoryObj<typeof meta> = {
  args: { variant: 'plain', padding: 'none', orientation: 'vertical' },
}
export const Logs: StoryObj<typeof meta> = {
  args: { orientation: 'both', variant: 'filled', height: 140 },
}
export const Horizontal: StoryObj<typeof meta> = {
  args: { orientation: 'horizontal', scrollbar: 'always' },
}

export const NestedLogs: StoryObj<typeof meta> = {
  render: () => (
    <div
      style={{ width: 'min(340px,80vw)', display: 'flex', flexDirection: 'column', height: 300 }}
    >
      <strong>Activity</strong>
      <ScrollArea
        variant="plain"
        orientation="vertical"
        aria-label="Members"
        style={{ flex: 1, minHeight: 0 }}
      >
        <ScrollArea aria-label="Events" orientation="both" height={120}>
          <pre>
            {Array.from({ length: 12 }, (_, i) => i + ' — ' + 'event '.repeat(20)).join('\n')}
          </pre>
        </ScrollArea>
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i}>Member {i + 1}</p>
        ))}
      </ScrollArea>
    </div>
  ),
}
