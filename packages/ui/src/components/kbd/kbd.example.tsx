import { Kbd, KbdGroup } from './kbd'
import type { MotionProps } from '../../lib/motion'
export function KbdExample({
  modifier = 'Ctrl',
  shortcut = 'K',
  ...options
}: MotionProps & { modifier?: string; shortcut?: string } = {}) {
  return (
    <KbdGroup {...options}>
      <Kbd>{modifier}</Kbd> + <Kbd>{shortcut}</Kbd>
    </KbdGroup>
  )
}
