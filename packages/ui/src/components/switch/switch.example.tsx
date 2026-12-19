import { Switch } from './switch'
import type { MotionProps } from '../../lib/motion'
export function SwitchExample(options: MotionProps = {}) {
  return (
    <label>
      <Switch {...options} defaultChecked /> Notifications
    </label>
  )
}
