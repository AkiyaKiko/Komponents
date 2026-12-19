import { Separator, SeparatorGroup } from './separator'
import type { MotionProps } from '../../lib/motion'
export function SeparatorExample(options: MotionProps = {}) {
  return (
    <SeparatorGroup {...options} style={{ width: 220 }}>
      Profile
      <Separator style={{ marginBlock: 16 }} />
      Account
    </SeparatorGroup>
  )
}
