import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type PaginationProps = MotionProps & Props<'nav'>
export function Pagination({ className, ...props }: PaginationProps) {
  return (
    <nav
      aria-label="Pagination"
      {...motionProps(props)}
      className={cn(
        'komponents inline-flex items-center gap-2 text-sm text-foreground flex-wrap',
        className,
      )}
    />
  )
}
export type PaginationLinkProps = MotionProps & Props<'a'>
export function PaginationLink({ className, ...props }: PaginationLinkProps) {
  return (
    <a
      {...motionProps(props)}
      className={cn(
        'komponents text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed inline-grid size-9 place-items-center rounded-md aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground',
        className,
      )}
    />
  )
}
