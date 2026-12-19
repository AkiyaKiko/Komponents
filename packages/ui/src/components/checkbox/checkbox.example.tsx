import { Checkbox } from './checkbox'
import type { MotionProps } from '../../lib/motion'
export function CheckboxExample(options: MotionProps = {}) {
  return (
    <label>
      <Checkbox {...options} defaultChecked /> Send updates
    </label>
  )
}
