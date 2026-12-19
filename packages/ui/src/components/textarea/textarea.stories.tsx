import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './textarea'
import { TextareaExample } from './textarea.example'
const meta = {
  title: 'Forms/Textarea',
  component: Textarea,
  parameters: {
    docs: { description: { component: 'Collects a longer message across several lines.' } },
  },
} satisfies Meta<typeof Textarea>
export default meta
export const Default: StoryObj = { render: () => <TextareaExample /> }
