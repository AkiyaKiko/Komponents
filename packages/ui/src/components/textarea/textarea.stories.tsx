import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './textarea'
const meta = {
  title: 'Forms/Textarea',
  component: Textarea,
  parameters: {
    docs: {
      description: {
        component:
          'Switch on richText for Markdown-style input rules and Ctrl/Cmd+B, I or U. Select text for quick actions. Rich values, onValueChange and form submissions use HTML. Plain mode uses text.',
      },
    },
  },
  args: {
    'aria-label': 'Notes',
    placeholder: 'Write a note…',
    rows: 4,
    richText: false,
    showToolbar: true,
    floatingToolbar: true,
    variant: 'outline',
    disabled: false,
    readOnly: false,
  },
  argTypes: {
    variant: { control: 'select', options: ['outline', 'soft', 'underline'] },
    showToolbar: { if: { arg: 'richText' } },
    floatingToolbar: { if: { arg: 'richText' } },
  },
} satisfies Meta<typeof Textarea>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const RichText: Story = {
  args: {
    richText: true,
    defaultValue: '<p>Select a few words to <strong>format them</strong>.</p>',
  },
}
export const FloatingOnly: Story = {
  args: { ...RichText.args, showToolbar: false, variant: 'soft' },
}
export const ReadOnly: Story = { args: { ...RichText.args, readOnly: true } }
