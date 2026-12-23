import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarExample } from './calendar.example'
const meta = {
  title: 'Forms/Calendar',
  component: CalendarExample,
  args: {
    controlled: false,
    initial: '2026-06-12',
    min: '2026-01-01',
    max: '2026-12-31',
    monday: true,
  },
  parameters: {
    docs: {
      description: {
        component: 'Select a local calendar date with arrow keys and configurable date limits.',
      },
    },
  },
} satisfies Meta<typeof CalendarExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
