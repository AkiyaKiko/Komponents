import type { Meta, StoryObj } from '@storybook/react-vite'
import { CopyButtonExample } from './copy-button.example'
const meta = {
  title: 'Actions/CopyButton',
  component: CopyButtonExample,
  args: { text: 'pnpm dev', label: 'Copy', duration: 1800, disabled: false },
  parameters: {
    docs: { description: { component: 'Copy text with accessible success and failure feedback.' } },
  },
} satisfies Meta<typeof CopyButtonExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
