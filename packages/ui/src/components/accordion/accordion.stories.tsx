import type { Meta, StoryObj } from '@storybook/react-vite'
import { motionControls } from '../../lib/motion.example'
import { AccordionExample } from './accordion.example'
const meta = {
  title: 'Data display/Accordion',
  component: AccordionExample,
  parameters: {
    docs: {
      description: {
        component:
          'Set motion on Accordion to animate expansion and collapse. Each panel can override the preset and duration.',
      },
    },
  },
  args: {
    multiple: false,
    collapsible: true,
    defaultPanel: 'one',
    motion: 'fade',
    exitMotion: 'fade',
    motionDuration: 360,
  },
  argTypes: motionControls,
} satisfies Meta<typeof AccordionExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const WithoutMotion: Story = { args: { motion: false } }
