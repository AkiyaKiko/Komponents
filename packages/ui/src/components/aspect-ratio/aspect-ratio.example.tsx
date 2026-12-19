import { AspectRatio } from './aspect-ratio'
import type { MotionProps } from '../../lib/motion'
export function AspectRatioExample(options: MotionProps = {}) {
  return (
    <div style={{ width: 240 }}>
      <AspectRatio {...options} ratio={16 / 9} style={{ display: 'grid', placeItems: 'center' }}>
        16 ∶ 9
      </AspectRatio>
    </div>
  )
}
