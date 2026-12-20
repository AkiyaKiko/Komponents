import { RadioGroup, RadioGroupItem } from './radio-group'
import type { MotionProps } from '../../lib/motion'
export function RadioGroupExample({
  defaultValue = 'public',
  ...options
}: MotionProps & { defaultValue?: string } = {}) {
  return (
    <RadioGroup defaultValue={defaultValue} {...options} aria-label="Visibility">
      <label>
        <RadioGroupItem value="public" /> Public
      </label>
      <label>
        <RadioGroupItem value="private" /> Private
      </label>
    </RadioGroup>
  )
}
