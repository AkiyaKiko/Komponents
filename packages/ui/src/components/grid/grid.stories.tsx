import type { Meta, StoryObj } from '@storybook/react-vite'

import { Card } from '../card/card'
import { Grid } from './grid'

const meta = {
  title: 'Layout/Grid',
  component: Grid,
  args: { columns: 3, gap: 'md' },
  argTypes: {
    justify: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },

    columns: { control: 'select', options: [1, 2, 3, 4] },
    gap: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
  render: (args) => (
    <Grid {...args}>
      {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((item) => (
        <Card variant="muted" padding="sm" key={item}>
          {item}
        </Card>
      ))}
    </Grid>
  ),
} satisfies Meta<typeof Grid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const TwoColumns: Story = { args: { columns: 2 } }
