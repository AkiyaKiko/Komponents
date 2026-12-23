import type { Meta, StoryObj } from '@storybook/react-vite'
import { ComboboxExample } from './combobox.example'
const meta = {
  title: 'Forms/Combobox',
  component: ComboboxExample,
  args: {
    inline: false,
    emptyText: 'No results',
    multiple: true,
    grouped: true,
    asyncSearch: false,
    custom: true,
    placeholder: 'Find a city',
    disabled: false,
    delay: 200,
    initial: true,
    controlled: false,
  },
  parameters: {
    docs: {
      description: {
        component: 'Search grouped suggestions, select one or more values and remove tags.',
      },
    },
  },
} satisfies Meta<typeof ComboboxExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
