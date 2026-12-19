import type { Meta, StoryObj } from '@storybook/react-vite'
import { Accordion } from './accordion'
import { AccordionExample } from './accordion.example'
const meta = {
  title: 'Data display/Accordion',
  component: Accordion,
  parameters: { docs: { description: { component: 'Expands one or more sections of content.' } } },
} satisfies Meta<typeof Accordion>
export default meta
export const Default: StoryObj = { render: () => <AccordionExample /> }
