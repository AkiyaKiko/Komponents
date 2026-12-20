import { Label } from './label'
import type { MotionProps } from '../../lib/motion'
export function LabelExample({
  caption = 'Remember me',
  defaultChecked = false,
  disabled = false,
  ...options
}: MotionProps & { caption?: string; defaultChecked?: boolean; disabled?: boolean } = {}) {
  return (
    <Label {...options}>
      <input type="checkbox" defaultChecked={defaultChecked} disabled={disabled} /> {caption}
    </Label>
  )
}
