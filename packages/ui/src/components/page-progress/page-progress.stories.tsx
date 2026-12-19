import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageProgressExample } from './page-progress.example'
const meta = {
  title: 'Feedback/PageProgress',
  component: PageProgressExample,
  parameters: {
    docs: {
      description: {
        component:
          'Keep PageProgress mounted in the app shell and bind active to navigation. Supply a percentage for measured work or omit value to estimate it until navigation finishes.',
      },
    },
  },
  args: {
    color: '#6266c1',
    height: 3,
    delay: 120,
    trickleInterval: 240,
    finishDuration: 300,
    glow: true,
  },
  argTypes: {},
} satisfies Meta<typeof PageProgressExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Controlled: Story = { args: { value: 54, delay: 0 } }
export const Minimal: Story = { args: { glow: false, height: 2 } }
