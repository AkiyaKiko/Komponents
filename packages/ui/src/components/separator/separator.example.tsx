import { Separator } from './separator'
import type { MotionProps } from '../../lib/motion'
export function SeparatorExample(options: MotionProps = {}) {
  return (
    <div style={{ width: 220 }}>
      Profile
      <Separator {...options} style={{ marginBlock: 16 }} />
      Account
    </div>
  )
}
