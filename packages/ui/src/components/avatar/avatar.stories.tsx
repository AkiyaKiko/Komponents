import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './avatar'
import { AvatarExample } from './avatar.example'
const meta = {
  title: 'Data display/Avatar',
  component: Avatar,
  parameters: { docs: { description: { component: 'Displays a profile image with a fallback.' } } },
} satisfies Meta<typeof Avatar>
export default meta
export const Default: StoryObj = { render: () => <AvatarExample /> }

export const Member: StoryObj<typeof AvatarExample> = {
  render: (args) => <AvatarExample {...args} />,
  args: { size: 'sm', showStatus: true, status: 'success', pulse: true },
}
export const BrokenImage: StoryObj = {
  render: () => <AvatarExample src="data:image/png,broken" size="lg" showStatus status="error" />,
}
