import type { Meta, StoryObj } from '@storybook/react-vite'
import { Breadcrumb } from './breadcrumb'
import { BreadcrumbExample } from './breadcrumb.example'
const meta = {
  title: 'Navigation/Breadcrumb',
  component: Breadcrumb,
  parameters: { docs: { description: { component: 'Shows the path to the current page.' } } },
} satisfies Meta<typeof Breadcrumb>
export default meta
export const Default: StoryObj = { render: () => <BreadcrumbExample /> }
