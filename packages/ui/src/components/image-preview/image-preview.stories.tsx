import type { Meta, StoryObj } from '@storybook/react-vite'
import { ImagePreviewExample } from './image-preview.example'
const meta = {
  title: 'Media/ImagePreview',
  component: ImagePreviewExample,
  args: { zoom: true, loop: true, start: 0, caption: 'Coast' },
  parameters: {
    docs: {
      description: {
        component:
          'Scroll to zoom and drag the enlarged image to pan. Use arrow keys to switch images and Escape to close.',
      },
    },
  },
} satisfies Meta<typeof ImagePreviewExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
