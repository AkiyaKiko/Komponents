import { Breadcrumb, BreadcrumbLink, BreadcrumbSeparator } from './breadcrumb'
import type { MotionProps } from '../../lib/motion'
export function BreadcrumbExample({
  root = 'Home',
  separator = '/',
  current = 'Projects',
  ...options
}: MotionProps & { root?: string; separator?: string; current?: string } = {}) {
  return (
    <Breadcrumb {...options}>
      <BreadcrumbLink href="/">{root}</BreadcrumbLink>
      <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>
      <span aria-current="page">{current}</span>
    </Breadcrumb>
  )
}
