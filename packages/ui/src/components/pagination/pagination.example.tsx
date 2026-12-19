import { Pagination, PaginationLink } from './pagination'
import type { MotionProps } from '../../lib/motion'
export function PaginationExample(options: MotionProps = {}) {
  return (
    <Pagination {...options}>
      <PaginationLink href="?page=1">1</PaginationLink>
      <PaginationLink href="?page=2" aria-current="page">
        2
      </PaginationLink>
      <PaginationLink href="?page=3">3</PaginationLink>
    </Pagination>
  )
}
