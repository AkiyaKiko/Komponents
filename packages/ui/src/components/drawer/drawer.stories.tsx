import type { Meta, StoryObj } from '@storybook/react-vite'
import { DrawerExample } from './drawer.example'
const meta = {
  title: 'Overlays/Drawer',
  component: DrawerExample,
  args: {
    side: 'bottom',
    swipe: true,
    title: 'Filters',
    trigger: 'Open drawer',
    content: 'Choose filters for your workspace.',
  },
  parameters: {
    docs: {
      description: {
        component: 'Open a mobile drawer and swipe its handle toward the edge to dismiss.',
      },
    },
  },
} satisfies Meta<typeof DrawerExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
