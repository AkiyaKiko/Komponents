import { Inline } from './inline'
import type { MotionProps } from '../../lib/motion'
export function InlineExample(options: MotionProps = {}) {
  return (
    <Inline {...options}>
      <span>Design</span>
      <span>Code</span>
      <span>Ship</span>
    </Inline>
  )
}
