import type { Meta, StoryObj } from '@storybook/react-vite'
import { DescriptionListExample } from './description-list.example'

const meta = {
  title: 'Data display/DescriptionList',
  component: DescriptionListExample,
  args: { variant: 'divided', layout: 'horizontal' },
} satisfies Meta<typeof DescriptionListExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Cards: Story = {
  args: { variant: 'cards', columns: 2, layout: 'vertical', file: 'recording-'.repeat(20) },
}
export const Missing: Story = { args: { file: '', placeholder: 'Unavailable' } }
