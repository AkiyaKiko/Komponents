import type { Meta, StoryObj } from '@storybook/react-vite'
import { Collapsible } from './collapsible'
import { CollapsibleExample } from './collapsible.example'
const meta = {
  title: 'Data display/Collapsible',
  component: Collapsible,
  parameters: { docs: { description: { component: 'Toggles the visibility of extra content.' } } },
} satisfies Meta<typeof Collapsible>
export default meta
export const Default: StoryObj = { render: () => <CollapsibleExample /> }
