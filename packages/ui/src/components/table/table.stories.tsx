import type { Meta, StoryObj } from '@storybook/react-vite'
import { Table } from './table'
import { TableExample } from './table.example'
const meta = {
  title: 'Data display/Table',
  component: Table,
  parameters: { docs: { description: { component: 'Organizes data in rows and columns.' } } },
} satisfies Meta<typeof Table>
export default meta
export const Default: StoryObj = { render: () => <TableExample /> }
