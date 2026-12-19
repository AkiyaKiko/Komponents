import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pagination } from './pagination'
import { PaginationExample } from './pagination.example'
const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  parameters: { docs: { description: { component: 'Moves between numbered pages.' } } },
} satisfies Meta<typeof Pagination>
export default meta
export const Default: StoryObj = { render: () => <PaginationExample /> }
