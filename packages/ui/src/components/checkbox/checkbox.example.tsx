import { Label } from '../label/label'
import { Checkbox } from './checkbox'
import type { MotionProps } from '../../lib/motion'
export function CheckboxExample({
  caption = 'Send updates',
  defaultChecked = true,
  indeterminate = false,
  disabled = false,
  ...options
}: MotionProps & {
  caption?: string
  defaultChecked?: boolean
  indeterminate?: boolean
  disabled?: boolean
} = {}) {
  return (
    <Label {...options}>
      <Checkbox
        disabled={disabled}
        defaultChecked={indeterminate ? 'indeterminate' : defaultChecked}
      />{' '}
      {caption}
    </Label>
  )
}
