import { Kbd, KbdGroup } from './kbd'
import type { MotionProps } from '../../lib/motion'
export function KbdExample(options: MotionProps = {}) {
  return (
    <KbdGroup {...options}>
      <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>
    </KbdGroup>
  )
}
