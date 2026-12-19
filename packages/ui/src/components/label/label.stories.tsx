import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label } from './label'
import { LabelExample } from './label.example'
const meta = {
  title: 'Forms/Label',
  component: Label,
  parameters: { docs: { description: { component: 'Associates a caption with a form control.' } } },
} satisfies Meta<typeof Label>
export default meta
export const Default: StoryObj = { render: () => <LabelExample /> }
