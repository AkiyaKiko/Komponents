import type { Meta, StoryObj } from '@storybook/react-vite'
import { AspectRatio } from './aspect-ratio'
import { AspectRatioExample } from './aspect-ratio.example'
const meta = {
  title: 'Layout/AspectRatio',
  component: AspectRatio,
  parameters: {
    docs: { description: { component: 'Keeps media at a consistent width-to-height ratio.' } },
  },
} satisfies Meta<typeof AspectRatio>
export default meta
export const Default: StoryObj = { render: () => <AspectRatioExample /> }
