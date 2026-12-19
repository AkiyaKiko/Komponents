import type { Meta, StoryObj } from '@storybook/react-vite'
import { HoverCard } from './hover-card'
import { HoverCardExample } from './hover-card.example'
const meta = {
  title: 'Overlays/HoverCard',
  component: HoverCard,
  parameters: { docs: { description: { component: 'Previews information about a link.' } } },
} satisfies Meta<typeof HoverCard>
export default meta
export const Default: StoryObj = { render: () => <HoverCardExample /> }
