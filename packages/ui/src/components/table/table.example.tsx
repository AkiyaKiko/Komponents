'use client'
import { useState } from 'react'
import { DataTable, type TableData } from './table'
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
export function TableExample({
  controlled = false,
  highlight = false,
  strike = false,
  ...options
}: DataTableProps & { controlled?: boolean; highlight?: boolean; strike?: boolean } = {}) {
  const initial: TableData = {
    ...projects,
    rows: projects.rows.map((row, i) => ({
      ...row,
      ...(i === 0 ? { highlight } : {}),
      ...(i === 1 ? { strike } : {}),
    })),
  }
  const [data, setData] = useState(initial)
  return (
    <DataTable
      data={controlled ? data : undefined}
      onDataChange={setData}
      defaultData={controlled ? undefined : initial}
      {...options}
    />
  )
}
