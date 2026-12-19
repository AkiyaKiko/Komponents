import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from './field'
import { FieldExample } from './field.example'
const meta = {
  title: 'Forms/Field',
  component: Field,
  parameters: {
    docs: { description: { component: 'Combines a label, help text and validation feedback.' } },
  },
} satisfies Meta<typeof Field>
export default meta
export const Default: StoryObj = { render: () => <FieldExample /> }
