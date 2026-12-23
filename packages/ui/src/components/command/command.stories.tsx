import type { Meta, StoryObj } from '@storybook/react-vite'
import { CommandExample } from './command.example'
const meta = {
  title: 'Navigation/Command',
  component: CommandExample,
  args: {
    dialog: true,
    grouped: true,
    shortcuts: true,
    emptyText: 'No matching commands',
    placeholder: 'Search commands',
  },
  parameters: {
    docs: {
      description: { component: 'Find and run grouped commands inline or inside a dialog.' },
    },
  },
} satisfies Meta<typeof CommandExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
