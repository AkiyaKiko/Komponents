import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from './spinner'
import { SpinnerExample } from './spinner.example'
const meta = {
  title: 'Feedback/Spinner',
  component: Spinner,
  parameters: { docs: { description: { component: 'Announces a pending operation.' } } },
} satisfies Meta<typeof Spinner>
export default meta
export const Default: StoryObj<typeof meta> = {
  args: { variant: 'orbit', cycleDuration: 1200 },
  render: (args) => <SpinnerExample {...args} />,
}
