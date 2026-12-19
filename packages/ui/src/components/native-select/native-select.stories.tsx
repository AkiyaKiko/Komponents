import type { Meta, StoryObj } from '@storybook/react-vite'
import { NativeSelect } from './native-select'
import { NativeSelectExample } from './native-select.example'
const meta = {
  title: 'Forms/NativeSelect',
  component: NativeSelect,
  parameters: {
    docs: { description: { component: 'Uses the browser’s built-in option picker.' } },
  },
} satisfies Meta<typeof NativeSelect>
export default meta
export const Default: StoryObj = { render: () => <NativeSelectExample /> }
