import { Skeleton, SkeletonGroup } from './skeleton'
import type { SkeletonProps, SkeletonGroupProps } from './skeleton'
export function SkeletonExample({
  effect,
  direction,
  cycleDuration,
  ...options
}: SkeletonProps & SkeletonGroupProps = {}) {
  return (
    <SkeletonGroup {...options} style={{ width: 'min(280px, 100%)' }}>
      <Skeleton
        effect={effect}
        direction={direction}
        cycleDuration={cycleDuration}
        style={{ height: 80 }}
      />
      <Skeleton effect={effect} direction={direction} cycleDuration={cycleDuration} />
      <Skeleton
        effect={effect}
        direction={direction}
        cycleDuration={cycleDuration}
        style={{ width: '65%' }}
      />
    </SkeletonGroup>
  )
}
