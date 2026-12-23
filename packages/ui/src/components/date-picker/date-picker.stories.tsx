import type { Meta, StoryObj } from '@storybook/react-vite'
import { DatePickerExample } from './date-picker.example'
const meta = {
  title: 'Forms/DatePicker',
  component: DatePickerExample,
  args: {
    controlled: false,
    placeholder: 'Select date',
    min: '',
    max: '',
    monday: true,
    disabled: false,
    initial: '',
  },
  parameters: {
    docs: {
      description: { component: 'Choose a date from a popover and return focus to the trigger.' },
    },
  },
} satisfies Meta<typeof DatePickerExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
