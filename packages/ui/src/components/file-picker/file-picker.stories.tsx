import type { Meta, StoryObj } from '@storybook/react-vite'
import { FilePickerExample } from './file-picker.example'
const meta = {
  title: 'Forms/FilePicker',
  component: FilePickerExample,
  args: {
    variant: 'dropzone',
    multiple: true,
    accept: '.vtt,.srt,.ass,.ssa,.json',
    maxFiles: 4,
    mode: 'append',
    showFileList: true,
  },
} satisfies Meta<typeof FilePickerExample>
export default meta
type Story = StoryObj<typeof meta>
export const Subtitles: Story = {}
export const Video: Story = {
  args: {
    label: 'Choose video',
    variant: 'button',
    accept: 'video/*',
    multiple: false,
    showFileList: false,
  },
}
export const SmallFiles: Story = {
  args: { maxSize: 20, rejectEmpty: true },
}
export const Busy: Story = { args: { loading: true } }
