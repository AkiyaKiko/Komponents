import type { Meta, StoryObj } from '@storybook/react-vite'
import { Kbd } from './kbd'
import { KbdExample } from './kbd.example'
const meta = {
  title: 'Data display/Kbd',
  component: Kbd,
  parameters: { docs: { description: { component: 'Displays a keyboard shortcut.' } } },
} satisfies Meta<typeof Kbd>
export default meta
export const Default: StoryObj = { render: () => <KbdExample /> }
