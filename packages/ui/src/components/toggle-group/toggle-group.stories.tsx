import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToggleGroup } from './toggle-group'
import { ToggleGroupExample } from './toggle-group.example'
const meta = {
  title: 'Actions/ToggleGroup',
  component: ToggleGroup,
  parameters: { docs: { description: { component: 'Selects one or several related actions.' } } },
} satisfies Meta<typeof ToggleGroup>
export default meta
export const Default: StoryObj = { render: () => <ToggleGroupExample /> }
