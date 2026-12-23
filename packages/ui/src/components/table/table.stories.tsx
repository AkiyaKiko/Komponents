import type { Meta, StoryObj } from '@storybook/react-vite'
import { TableExample } from './table.example'
const meta = {
  title: 'Data display/Table',
  component: TableExample,
  parameters: {
    docs: {
      description: {
        component:
          'Sort and filter columns, edit a value with Enter or a double click, or select rows and columns to update their intersection. Supply data and onDataChange to persist edits.',
      },
    },
  },
  args: {
    variant: 'striped',
    compact: false,
    pageSize: 0,
    sortable: true,
    filterable: true,
    editable: true,
    editTrigger: 'double-click',
    multiSelect: true,
    rowActions: true,
    columnActions: true,
    formatting: true,
    deleteEffect: 'collapse',
    deleteDuration: 300,
  },
  argTypes: {
    variant: { control: 'select', options: ['plain', 'striped', 'grid'] },
    editTrigger: { control: 'select', options: ['click', 'double-click'] },
    deleteEffect: { control: 'select', options: ['none', 'fade', 'collapse', 'slide'] },
  },
} satisfies Meta<typeof TableExample>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const ReadOnly: Story = {
  args: {
    editable: false,
    formatting: false,
    rowActions: false,
    columnActions: false,
    filterable: false,
    variant: 'plain',
  },
}
export const Spreadsheet: Story = {
  args: { variant: 'grid', editTrigger: 'click', compact: true, deleteEffect: 'slide' },
}
export const Staggered: Story = { args: { motion: 'slide-up', stagger: 90 } }

export const Paginated: StoryObj<typeof meta> = { args: { pageSize: 2 } }
