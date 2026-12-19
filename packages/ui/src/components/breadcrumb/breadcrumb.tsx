import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type BreadcrumbProps = MotionProps & Props<'nav'>
export function Breadcrumb({ className, ...props }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      {...motionProps(props)}
      className={cn(
        'komponents inline-flex items-center gap-2 text-sm text-foreground flex-wrap',
        className,
      )}
    />
  )
}
export type BreadcrumbLinkProps = MotionProps & Props<'a'>
export function BreadcrumbLink({ className, ...props }: BreadcrumbLinkProps) {
  return (
    <a
      {...motionProps(props)}
      className={cn(
        'komponents text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed hover:underline',
        className,
      )}
    />
  )
}
export type BreadcrumbSeparatorProps = MotionProps & Props<'span'>
export function BreadcrumbSeparator({ className, children, ...props }: BreadcrumbSeparatorProps) {
  return (
    <span
      aria-hidden="true"
      {...motionProps(props)}
      className={cn('komponents text-muted-foreground', className)}
    >
      {children ?? '/'}
    </span>
  )
}
