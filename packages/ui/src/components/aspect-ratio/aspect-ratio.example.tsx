import { AspectRatio } from './aspect-ratio'
import type { MotionProps } from '../../lib/motion'
export function AspectRatioExample({
  width = 16,
  height = 9,
  ...options
}: MotionProps & { width?: number; height?: number } = {}) {
  return (
    <div style={{ width: 'min(240px,100%,' + (200 * width) / height + 'px)' }}>
      <AspectRatio
        {...options}
        ratio={width / height}
        style={{ display: 'grid', placeItems: 'center' }}
      >
        {width} ∶ {height}
      </AspectRatio>
    </div>
  )
}
