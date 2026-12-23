import type { Meta, StoryObj } from '@storybook/react-vite'
import { SeparatorExample } from './separator.example'
const meta = {
  title: 'Layout/Separator',
  component: SeparatorExample,
  args: { orientation: 'horizontal', spacing: 16, label: 'or' },
  argTypes: { orientation: { control: 'select', options: ['horizontal', 'vertical'] } },
  parameters: {
    docs: { description: { component: 'Divides related sections horizontally or vertically.' } },
  },
} satisfies Meta<typeof SeparatorExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
