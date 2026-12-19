import { Label } from '../label/label'
import { Switch } from './switch'
import type { MotionProps } from '../../lib/motion'
export function SwitchExample(options: MotionProps = {}) {
  return (
    <Label {...options}>
      <Switch defaultChecked /> Notifications
    </Label>
  )
}
