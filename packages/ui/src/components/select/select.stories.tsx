import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './select'
import { SelectExample } from './select.example'
const meta = {
  title: 'Overlays/Select',
  component: Select,
  parameters: {
    docs: { description: { component: 'Picks one value from a searchable-by-typing list.' } },
  },
} satisfies Meta<typeof Select>
export default meta
export const Default: StoryObj = { render: () => <SelectExample /> }
