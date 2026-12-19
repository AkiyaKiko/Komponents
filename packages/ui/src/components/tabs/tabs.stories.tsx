import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from './tabs'
import { TabsExample } from './tabs.example'
const meta = {
  title: 'Navigation/Tabs',
  component: Tabs,
  parameters: {
    docs: { description: { component: 'Switches between related views with arrow keys.' } },
  },
} satisfies Meta<typeof Tabs>
export default meta
export const Default: StoryObj = { render: () => <TabsExample /> }
