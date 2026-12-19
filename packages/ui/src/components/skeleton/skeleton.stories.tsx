import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from './skeleton'
import { SkeletonExample } from './skeleton.example'
const meta = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  parameters: { docs: { description: { component: 'Reserves space while content loads.' } } },
} satisfies Meta<typeof Skeleton>
export default meta
export const Default: StoryObj<typeof meta> = {
  args: { motion: true, effect: 'shimmer', direction: 'down-right', cycleDuration: 1500 },
  render: (args) => <SkeletonExample {...args} />,
}
