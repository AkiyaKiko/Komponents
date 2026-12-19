'use client'
import { DataTable } from './table'
import type { DataTableProps } from './table'
const projects = {
  columns: [
    { id: 'project', label: 'Project' },
    { id: 'owner', label: 'Owner' },
    { id: 'status', label: 'Status' },
    { id: 'tasks', label: 'Tasks' },
  ],
  rows: [
    { id: '1', cells: { project: 'Playground', owner: 'Alex', status: 'In review', tasks: 12 } },
    { id: '2', cells: { project: 'Design kit', owner: 'Mina', status: 'Active', tasks: 8 } },
    { id: '3', cells: { project: 'Registry', owner: 'Sam', status: 'Active', tasks: 25 } },
    { id: '4', cells: { project: 'Migration', owner: 'Alex', status: 'Done', tasks: 4 } },
  ],
}
export function TableExample(options: DataTableProps = {}) {
  return <DataTable label="Projects" defaultData={projects} {...options} />
}
