import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './switch'
import { SwitchExample } from './switch.example'
const meta = {
  title: 'Forms/Switch',
  component: Switch,
  parameters: { docs: { description: { component: 'Turns a setting on or off.' } } },
} satisfies Meta<typeof Switch>
export default meta
export const Default: StoryObj = { render: () => <SwitchExample /> }
