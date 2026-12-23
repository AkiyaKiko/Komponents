import type { Meta, StoryObj } from '@storybook/react-vite'
import { ImagePreviewExample } from './image-preview.example'
const meta = {
  title: 'Media/ImagePreview',
  component: ImagePreviewExample,
  args: { zoom: true, loop: true, start: 0, caption: 'Coast' },
  parameters: {
    docs: {
      description: { component: 'Preview images in a dialog, zoom and navigate with arrow keys.' },
    },
  },
} satisfies Meta<typeof ImagePreviewExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
