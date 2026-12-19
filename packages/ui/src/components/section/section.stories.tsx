import type { Meta, StoryObj } from '@storybook/react-vite'
import { SectionExample } from './section.example'
const meta = {
  title: 'Layout/Section',
  component: SectionExample,
  parameters: {
    docs: { description: { component: 'Arrange a section heading and supporting content.' } },
  },
  args: { direction: 'vertical', align: 'start', justify: 'start', textAlign: 'left', gap: 'md' },
  argTypes: {
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
    direction: { control: 'select', options: ['vertical', 'horizontal'] },
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between', 'around', 'evenly'],
    },
    textAlign: { control: 'select', options: ['left', 'center', 'right'] },
    gap: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof SectionExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Centered: Story = { args: { align: 'center', textAlign: 'center' } }
