import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from './progress'
import { ProgressExample } from './progress.example'
const meta = {
  title: 'Feedback/Progress',
  component: Progress,
  parameters: { docs: { description: { component: 'Shows measured progress towards a goal.' } } },
} satisfies Meta<typeof Progress>
export default meta
export const Default: StoryObj = { render: () => <ProgressExample /> }
