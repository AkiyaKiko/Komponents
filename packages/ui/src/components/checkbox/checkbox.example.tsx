import { Label } from '../label/label'
import { Checkbox } from './checkbox'
import type { MotionProps } from '../../lib/motion'
export function CheckboxExample(options: MotionProps = {}) {
  return (
    <Label {...options}>
      <Checkbox defaultChecked /> Send updates
    </Label>
  )
}
