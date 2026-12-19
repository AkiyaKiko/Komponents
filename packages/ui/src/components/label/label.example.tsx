import { Label } from './label'
import type { MotionProps } from '../../lib/motion'
export function LabelExample(options: MotionProps = {}) {
  return (
    <Label {...options}>
      <input type="checkbox" /> Remember me
    </Label>
  )
}
