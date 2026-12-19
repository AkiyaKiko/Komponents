import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, listProps, type StaggerProps, type MotionProps } from '../../lib/motion.js'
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
