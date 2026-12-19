import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroup } from './radio-group'
import { RadioGroupExample } from './radio-group.example'
const meta = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  parameters: { docs: { description: { component: 'Allows a single choice from a list.' } } },
} satisfies Meta<typeof RadioGroup>
export default meta
export const Default: StoryObj = { render: () => <RadioGroupExample /> }
