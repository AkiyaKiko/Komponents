import type { Meta, StoryObj } from '@storybook/react-vite'
import { Section } from './section'
import { SectionExample } from './section.example'
const meta = {
  title: 'Layout/Section',
  component: Section,
  parameters: {
    docs: { description: { component: 'Groups content in a semantic page section.' } },
  },
} satisfies Meta<typeof Section>
export default meta
export const Default: StoryObj = { render: () => <SectionExample /> }
