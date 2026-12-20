import { Label } from '../label/label'
import { Switch } from './switch'
import type { MotionProps } from '../../lib/motion'
export function SwitchExample({
  caption = 'Notifications',
  defaultChecked = true,
  disabled = false,
  ...options
}: MotionProps & { caption?: string; defaultChecked?: boolean; disabled?: boolean } = {}) {
  return (
    <Label {...options}>
      <Switch disabled={disabled} defaultChecked={defaultChecked} /> {caption}
    </Label>
  )
}
