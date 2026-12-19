import { Breadcrumb, BreadcrumbLink, BreadcrumbSeparator } from './breadcrumb'
import type { MotionProps } from '../../lib/motion'
export function BreadcrumbExample(options: MotionProps = {}) {
  return (
    <Breadcrumb {...options}>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
      <BreadcrumbSeparator />
      <span aria-current="page">Projects</span>
    </Breadcrumb>
  )
}
