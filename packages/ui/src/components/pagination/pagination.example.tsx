import { Pagination, PaginationLink } from './pagination'
import type { MotionProps } from '../../lib/motion'
export function PaginationExample({
  count = 3,
  current = 2,
  ...options
}: MotionProps & { count?: number; current?: number } = {}) {
  return (
    <Pagination {...options}>
      {Array.from({ length: count }, (_, i) => (
        <PaginationLink
          key={i}
          href={'?page=' + (i + 1)}
          aria-current={current === i + 1 ? 'page' : undefined}
        >
          {i + 1}
        </PaginationLink>
      ))}
    </Pagination>
  )
}
