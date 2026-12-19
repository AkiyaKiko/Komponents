import type { Meta, StoryObj } from '@storybook/react-vite'
import { ButtonGroup } from './button-group'
import { ButtonGroupExample } from './button-group.example'
const meta = {
  title: 'Actions/ButtonGroup',
  component: ButtonGroup,
  parameters: {
    docs: { description: { component: 'Groups related actions in a compact toolbar.' } },
  },
} satisfies Meta<typeof ButtonGroup>
export default meta
export const Default: StoryObj = { render: () => <ButtonGroupExample /> }
