'use client'
import { Button } from '../button/button.js'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import type { ComponentPropsWithRef as Props } from 'react'

import {
  motionProps,
  listProps,
  staggerMs,
  type StaggerProps,
  type MotionProps,
} from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type TableProps = MotionProps & Props<'table'>
export function Table({ className, ...props }: TableProps) {
  return (
    <table
      {...motionProps(props)}
      className={cn(
        'komponents w-full text-left text-sm border-collapse text-foreground',
        className,
      )}
    />
  )
}
export type TableCaptionProps = MotionProps & Props<'caption'>
export function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption
      {...motionProps(props)}
      className={cn('komponents caption-bottom pt-3 text-muted-foreground', className)}
    />
  )
}
export type TableHeaderProps = MotionProps & Props<'thead'>
export function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead {...motionProps(props)} className={cn('komponents bg-muted', className)} />
}
export type TableBodyProps = StaggerProps & MotionProps & Props<'tbody'>
export function TableBody({ className, ...props }: TableBodyProps) {
  return <tbody {...listProps(props)} className={cn('komponents bg-card', className)} />
}
export type TableRowProps = MotionProps & Props<'tr'>
export function TableRow({ className, ...props }: TableRowProps) {
  return (
    <tr
      {...motionProps(props)}
      className={cn(
        'komponents border-0 border-b border-solid border-border hover:bg-muted',
        className,
      )}
    />
  )
}
export type TableHeadProps = MotionProps & Props<'th'>
export function TableHead({ className, ...props }: TableHeadProps) {
  return (
    <th {...motionProps(props)} className={cn('komponents px-4 py-3 font-medium', className)} />
  )
}
export type TableCellProps = MotionProps & Props<'td'>
export function TableCell({ className, ...props }: TableCellProps) {
  return <td {...motionProps(props)} className={cn('komponents px-4 py-3', className)} />
}
export type TableFooterProps = MotionProps & Props<'tfoot'>
export function TableFooter({ className, ...props }: TableFooterProps) {
  return (
    <tfoot {...motionProps(props)} className={cn('komponents font-medium bg-muted', className)} />
  )
}

export type TableMark = { highlight?: boolean; strike?: boolean }
export type DataColumn = TableMark & {
  id: string
  label: string
  editable?: boolean
  sortable?: boolean
  filterable?: boolean
}
export type DataRow = TableMark & { id: string; cells: Record<string, string | number> }
export interface TableData {
  columns: DataColumn[]
  rows: DataRow[]
}
export type DataTableProps = MotionProps &
  StaggerProps & {
    data?: TableData
    defaultData?: TableData
    onDataChange?: (next: TableData) => void
    label?: string
    className?: string
    variant?: 'plain' | 'striped' | 'grid'
    pageSize?: number
    compact?: boolean
    sortable?: boolean
    filterable?: boolean
    editable?: boolean
    editTrigger?: 'click' | 'double-click'
    multiSelect?: boolean
    rowActions?: boolean
    columnActions?: boolean
    formatting?: boolean
    deleteEffect?: 'none' | 'fade' | 'collapse' | 'slide'
    deleteDuration?: number
  }

type Axis = 'rows' | 'columns'
type Target = { row: string | null; column: string }
type Selection = { rows: string[]; columns: string[] }
const emptySelection: Selection = { rows: [], columns: [] }
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })
const cellValue = (row: DataRow, id: string) =>
  Object.hasOwn(row.cells, id) ? String(row.cells[id] ?? '') : ''
function nextId(prefix: string, items: { id: string }[]) {
  let n = items.length + 1
  while (items.some((item) => item.id === prefix + n)) n++
  return prefix + n
}

function CellEditor({
  initial,
  label,
  finish,
}: {
  initial: string
  label: string
  finish: (value?: string) => void
}) {
  const done = useRef(false)
  const end = (value?: string) => {
    if (!done.current) {
      done.current = true
      finish(value)
    }
  }
  return (
    <input
      aria-label={label}
      className="k-cell-input"
      defaultValue={initial}
      autoFocus
      onFocus={(e) => e.target.select()}
      onBlur={(e) => end(e.currentTarget.value)}
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing) return
        if (e.key === 'Escape' || e.key === 'Enter') {
          e.preventDefault()
          e.stopPropagation()
          end(e.key === 'Enter' ? e.currentTarget.value : undefined)
        }
      }}
    />
  )
}

/** Rows and columns require stable, unique IDs. Use data + onDataChange for controlled editing. */
export function DataTable({
  data,
  defaultData,
  onDataChange,
  label = 'Data table',
  variant = 'striped',
  compact = false,
  pageSize = 0,
  sortable = true,
  filterable = true,
  editable = true,
  editTrigger = 'double-click',
  multiSelect = true,
  rowActions = true,
  columnActions = true,
  formatting = true,
  deleteEffect = 'collapse',
  deleteDuration = 260,
  className,
  stagger,
  ...animation
}: DataTableProps) {
  const [local, setLocal] = useState<TableData>(() => defaultData ?? { columns: [], rows: [] })
  const model = data ?? local
  const { rows, columns } = model
  const [history, setHistory] = useState<TableData[]>([])
  const [filters, setFilters] = useState<Record<string, string>>({})
  const [sort, setSort] = useState<{ id: string; descending: boolean } | null>(null)
  const [selection, setSelection] = useState<Selection>(emptySelection)
  const [editing, setEditing] = useState<Target | null>(null)
  const [batch, setBatch] = useState('')
  const [pending, setPending] = useState<{
    axis: Axis
    ids: Set<string>
    ms: number
    effect: string
  } | null>(null)
  useEffect(() => {
    if (!multiSelect) setSelection(emptySelection)
  }, [multiSelect])
  const pickedRows = new Set(selection.rows)
  const pickedColumns = new Set(selection.columns)
  const selectedRows = rows.filter((row) => pickedRows.has(row.id))
  const selectedColumns = columns.filter((col) => pickedColumns.has(col.id))
  const count = selectedRows.length + selectedColumns.length
  const selecting = rowActions || columnActions || formatting || editable
  const hasFilters = Object.values(filters).some(Boolean)
  const activeSort =
    sortable && columns.some((c) => c.id === sort?.id && c.sortable !== false) ? sort : null
  const filtered = useMemo(() => {
    const result = rows.filter(
      (row) =>
        !filterable ||
        columns.every((col) => {
          const query = Object.hasOwn(filters, col.id)
            ? filters[col.id]?.trim().toLocaleLowerCase()
            : ''
          return (
            !query ||
            col.filterable === false ||
            cellValue(row, col.id).toLocaleLowerCase().includes(query)
          )
        }),
    )
    if (activeSort)
      result.sort(
        (a, b) =>
          collator.compare(cellValue(a, activeSort.id), cellValue(b, activeSort.id)) *
          (activeSort.descending ? -1 : 1),
      )
    return result
  }, [rows, columns, filterable, filters, activeSort])
  const [page, go] = useState(0)
  const limit = Math.max(0, Math.floor(pageSize))
  const pages = limit ? Math.max(1, Math.ceil(filtered.length / limit)) : 1
  const current = Math.min(page, pages - 1)
  const visible = limit ? filtered.slice(current * limit, (current + 1) * limit) : filtered
  function clear() {
    go(0)
    setSelection(emptySelection)
    setBatch('')
    setEditing(null)
  }
  function publish(next: TableData, remember = true) {
    if (remember) setHistory((prev) => [...prev.slice(-19), model])
    if (data === undefined) setLocal(next)
    onDataChange?.(next)
  }
  function resetView() {
    setSort(null)
    setFilters({})
    clear()
  }
  function toggle(axis: Axis, id: string) {
    setSelection((old) => {
      const ids = old[axis]
      const next = ids.includes(id)
        ? ids.filter((v) => v !== id)
        : [...(multiSelect ? ids : []), id]
      return { ...(multiSelect ? old : emptySelection), [axis]: next }
    })
  }
  function add(axis: Axis) {
    resetView()
    if (axis === 'rows') {
      const id = nextId('row', rows)
      publish({ ...model, rows: [...rows, { id, cells: {} }] })
      const first = columns.find((c) => c.editable !== false)
      if (first && editable) setEditing({ row: id, column: first.id })
    } else {
      const id = nextId('column', columns)
      publish({ ...model, columns: [...columns, { id, label: 'Column ' + (columns.length + 1) }] })
      if (editable) setEditing({ row: null, column: id })
    }
  }
  function applyMark(key: keyof TableMark) {
    const enabled = ![...selectedRows, ...selectedColumns].every((item) => item[key])
    publish({
      rows: rows.map((r) => (pickedRows.has(r.id) ? { ...r, [key]: enabled } : r)),
      columns: columns.map((c) => (pickedColumns.has(c.id) ? { ...c, [key]: enabled } : c)),
    })
  }
  function fill() {
    const fields = (selectedColumns.length ? selectedColumns : columns).filter(
      (c) => c.editable !== false,
    )
    const patch = Object.fromEntries(fields.map((c) => [c.id, batch]))
    const targets = selectedRows.length ? pickedRows : new Set(visible.map((r) => r.id))
    publish({
      ...model,
      rows: rows.map((r) => (targets.has(r.id) ? { ...r, cells: { ...r.cells, ...patch } } : r)),
    })
    clear()
  }
  function beginDelete(axis: Axis) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setPending({
      axis,
      ids: new Set(selection[axis]),
      effect: deleteEffect,
      ms:
        reduced || deleteEffect === 'none' || animation.motion === false
          ? 0
          : Math.max(0, deleteDuration),
    })
  }
  // Apply the removal to the latest controlled data, even if the parent refreshed it mid-animation.
  const finishDelete = useRef<() => void>(() => {})
  useLayoutEffect(() => {
    finishDelete.current = () => {
      if (!pending) return
      const ids = pending.ids
      if (pending.axis === 'rows') {
        publish({ ...model, rows: rows.filter((r) => !ids.has(r.id)) })
      } else {
        publish({
          columns: columns.filter((c) => !ids.has(c.id)),
          rows: rows.map((r) => ({
            ...r,
            cells: Object.fromEntries(Object.entries(r.cells).filter(([id]) => !ids.has(id))),
          })),
        })
        setFilters((prev) =>
          Object.fromEntries(Object.entries(prev).filter(([id]) => !ids.has(id))),
        )
        if (sort && ids.has(sort.id)) setSort(null)
      }
      clear()
      setPending(null)
    }
  })
  useEffect(() => {
    if (!pending) return
    const timer = setTimeout(() => finishDelete.current(), pending.ms)
    return () => clearTimeout(timer)
  }, [pending])
  function deleting(axis: Axis, id: string) {
    return pending?.axis === axis && pending.ids.has(id) && pending.ms ? pending.effect : undefined
  }
  function edit(row: DataRow | null, col: DataColumn) {
    const initial = row ? cellValue(row, col.id) : col.label
    const target = { row: row?.id ?? null, column: col.id }
    const allowed = editable && col.editable !== false && !pending
    if (allowed && editing?.row === target.row && editing.column === target.column) {
      return (
        <CellEditor
          label={row ? 'Edit ' + col.label : 'Rename ' + col.label}
          initial={initial}
          finish={(value) => {
            setEditing(null)
            if (value === undefined || initial === value) return
            if (row)
              publish({
                ...model,
                rows: rows.map((r) =>
                  r.id === row.id ? { ...r, cells: { ...r.cells, [col.id]: value } } : r,
                ),
              })
            else if (value.trim())
              publish({
                ...model,
                columns: columns.map((c) => (c.id === col.id ? { ...c, label: value.trim() } : c)),
              })
          }}
        />
      )
    }
    const begin = () => setEditing(target)
    const text = initial || '—'
    if (!allowed) return text
    return (
      <button
        type="button"
        className="k-cell-value"
        title={
          (editTrigger === 'click' ? 'Click' : 'Double-click') + (row ? ' to edit' : ' to rename')
        }
        onClick={(e) => {
          if (editTrigger === 'click' || e.detail === 0) begin()
        }}
        onDoubleClick={begin}
      >
        {text}
      </button>
    )
  }
  const allSelected = visible.length > 0 && visible.every((row) => pickedRows.has(row.id))
  const busy = !!pending
  return (
    <div
      className={cn(
        'komponents k-data w-full min-w-0 text-sm text-foreground bg-card rounded-lg border border-solid border-border',
        className,
      )}
      data-variant={variant}
      data-compact={compact}
      {...motionProps({
        ...animation,
        style: {
          '--k-remove': (pending?.ms ?? 0) + 'ms',
          '--k-row-delay': Math.max(0, visible.length - 1) * staggerMs(stagger) + 'ms',
        } as CSSProperties,
      })}
    >
      <div className="k-data-tools" role="group" aria-label="Table tools">
        <strong>{label}</strong>
        <span role="status">
          {visible.length} / {rows.length} rows
        </span>
        <div className="k-data-actions">
          {rowActions && (
            <button type="button" disabled={busy || !columns.length} onClick={() => add('rows')}>
              + Row
            </button>
          )}
          {columnActions && (
            <button type="button" disabled={busy} onClick={() => add('columns')}>
              + Column
            </button>
          )}
          {history.length > 0 && (
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                const last = history.at(-1)
                if (last) {
                  publish(last, false)
                  setHistory(history.slice(0, -1))
                  resetView()
                }
              }}
            >
              Undo
            </button>
          )}
          {(hasFilters || sort) && (
            <button type="button" disabled={busy} onClick={resetView}>
              Reset view
            </button>
          )}
        </div>
      </div>
      {selecting && count > 0 && (
        <div className="k-data-tools k-selection" role="group" aria-label="Selection">
          <strong>
            {selectedRows.length} {selectedRows.length === 1 ? 'row' : 'rows'} ·{' '}
            {selectedColumns.length} {selectedColumns.length === 1 ? 'column' : 'columns'}
          </strong>
          {editable && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!busy) fill()
              }}
            >
              <input
                aria-label="Batch value"
                placeholder="Set value…"
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
              />
              <button
                type="submit"
                disabled={busy}
                title="Fill the intersection, or all visible cells on the selected axis"
              >
                Apply
              </button>
            </form>
          )}
          {formatting && (
            <>
              <button
                type="button"
                aria-pressed={[...selectedRows, ...selectedColumns].every((x) => x.highlight)}
                disabled={busy}
                onClick={() => applyMark('highlight')}
              >
                Highlight
              </button>
              <button
                type="button"
                aria-pressed={[...selectedRows, ...selectedColumns].every((x) => x.strike)}
                disabled={busy}
                onClick={() => applyMark('strike')}
              >
                Strike
              </button>
            </>
          )}
          {rowActions && selectedRows.length > 0 && (
            <button
              type="button"
              data-danger=""
              disabled={busy}
              onClick={() => beginDelete('rows')}
            >
              Delete rows
            </button>
          )}
          {columnActions && selectedColumns.length > 0 && (
            <button
              type="button"
              data-danger=""
              disabled={busy}
              onClick={() => beginDelete('columns')}
            >
              Delete columns
            </button>
          )}
          <button type="button" disabled={busy} onClick={clear}>
            Clear
          </button>
        </div>
      )}
      <div className="k-scroll k-table-scroll">
        <Table aria-label={label} aria-busy={busy}>
          <TableHeader>
            <TableRow>
              {selecting && (
                <TableHead>
                  {multiSelect && (
                    <input
                      type="checkbox"
                      aria-label="Select visible rows"
                      checked={allSelected}
                      disabled={busy || !visible.length}
                      onChange={() =>
                        setSelection({
                          ...selection,
                          rows: allSelected
                            ? selection.rows.filter((id) => !visible.some((row) => row.id === id))
                            : [...new Set([...selection.rows, ...visible.map((row) => row.id)])],
                        })
                      }
                    />
                  )}
                </TableHead>
              )}
              {columns.map((col) => (
                <TableHead
                  key={col.id}
                  scope="col"
                  data-remove={deleting('columns', col.id)}
                  data-highlight={col.highlight}
                  data-strike={col.strike}
                  data-picked={pickedColumns.has(col.id)}
                  aria-sort={
                    activeSort?.id === col.id
                      ? activeSort.descending
                        ? 'descending'
                        : 'ascending'
                      : undefined
                  }
                >
                  <div className="k-heading">
                    {selecting && (
                      <input
                        type="checkbox"
                        aria-label={'Select column ' + col.label}
                        checked={pickedColumns.has(col.id)}
                        disabled={busy}
                        onChange={() => toggle('columns', col.id)}
                      />
                    )}
                    {edit(null, col)}
                    {sortable && col.sortable !== false && (
                      <button
                        type="button"
                        className="k-sort"
                        aria-label={'Sort by ' + col.label}
                        disabled={busy}
                        onClick={() => {
                          go(0)
                          setSort(
                            activeSort?.id !== col.id
                              ? { id: col.id, descending: false }
                              : activeSort.descending
                                ? null
                                : { id: col.id, descending: true },
                          )
                        }}
                      >
                        {activeSort?.id === col.id ? (activeSort.descending ? '↓' : '↑') : '↕'}
                      </button>
                    )}
                  </div>
                  {filterable && col.filterable !== false && (
                    <input
                      className="k-filter"
                      type="search"
                      placeholder="Filter…"
                      aria-label={'Filter ' + col.label}
                      disabled={busy}
                      value={Object.hasOwn(filters, col.id) ? filters[col.id] : ''}
                      onChange={(e) => {
                        clear()
                        go(0)
                        setFilters({ ...filters, [col.id]: e.target.value })
                      }}
                    />
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody {...(stagger ? { ...animation, stagger } : {})}>
            {visible.map((row) => (
              <TableRow
                key={row.id}
                data-picked={pickedRows.has(row.id)}
                data-remove={deleting('rows', row.id)}
              >
                {selecting && (
                  <TableCell>
                    <input
                      type="checkbox"
                      checked={pickedRows.has(row.id)}
                      disabled={busy}
                      aria-label={'Select row ' + row.id}
                      onChange={() => toggle('rows', row.id)}
                    />
                  </TableCell>
                )}
                {columns.map((col) => (
                  <TableCell
                    key={col.id}
                    data-remove={deleting('columns', col.id)}
                    data-picked={pickedColumns.has(col.id)}
                    data-highlight={row.highlight || col.highlight}
                    data-strike={row.strike || col.strike}
                  >
                    {edit(row, col)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {!visible.length && <div className="k-empty">No rows to display</div>}
      </div>
      {limit > 0 && (
        <nav
          aria-label="Table pages"
          className="komponents flex items-center justify-end gap-3 p-2"
        >
          <Button
            type="button"
            variant="soft"
            size="sm"
            disabled={busy || !current}
            onClick={() => go(current - 1)}
          >
            Previous
          </Button>
          <span aria-live="polite">
            {current + 1} / {pages}
          </span>
          <Button
            type="button"
            size="sm"
            variant="soft"
            disabled={busy || current + 1 >= pages}
            onClick={() => go(current + 1)}
          >
            Next
          </Button>
        </nav>
      )}
    </div>
  )
}
