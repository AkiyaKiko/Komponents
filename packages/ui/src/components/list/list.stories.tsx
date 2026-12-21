import type { Meta, StoryObj } from '@storybook/react-vite'
import { ListExample } from './list.example'

const meta = {
  title: 'Data display/List',
  component: ListExample,
  args: { variant: 'cards', size: 'sm' },
} satisfies Meta<typeof ListExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const LongTitles: Story = {
  args: { variant: 'divided', title: 'very-long-id-'.repeat(10), motion: 'fade', stagger: true },
}
export const NoItems: Story = { args: { empty: true } }
export const Disabled: Story = { args: { disabled: true } }
