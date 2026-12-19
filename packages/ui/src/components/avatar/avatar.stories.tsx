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
