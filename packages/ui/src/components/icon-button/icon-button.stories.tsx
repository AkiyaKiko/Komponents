import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButton } from './icon-button'
import { IconButtonExample } from './icon-button.example'
const meta = {
  title: 'Actions/IconButton',
  component: IconButton,
  parameters: {
    docs: {
      description: { component: 'Provides a compact action with a required accessible name.' },
    },
  },
} satisfies Meta<typeof IconButton>
export default meta
export const Default: StoryObj = { render: () => <IconButtonExample /> }
