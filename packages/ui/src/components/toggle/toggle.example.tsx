import { Toggle } from './toggle'
import type { MotionProps } from '../../lib/motion'
export function ToggleExample(options: MotionProps = {}) {
  return (
    <Toggle {...options} aria-label="Bold">
      <strong>B</strong>
    </Toggle>
  )
}
