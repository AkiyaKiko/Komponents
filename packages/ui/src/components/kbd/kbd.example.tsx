import { Kbd } from './kbd'
import type { MotionProps } from '../../lib/motion'
export function KbdExample(options: MotionProps = {}) {
  return (
    <span>
      <Kbd {...options}>Ctrl</Kbd> + <Kbd {...options}>K</Kbd>
    </span>
  )
}
