import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toggle } from './toggle'
import { ToggleExample } from './toggle.example'
const meta = {
  title: 'Actions/Toggle',
  component: Toggle,
  parameters: {
    docs: { description: { component: 'Keeps an action pressed until it is toggled again.' } },
  },
} satisfies Meta<typeof Toggle>
export default meta
export const Default: StoryObj = { render: () => <ToggleExample /> }
