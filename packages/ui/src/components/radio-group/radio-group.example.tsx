import { RadioGroup, RadioGroupItem } from './radio-group'
import type { MotionProps } from '../../lib/motion'
export function RadioGroupExample(options: MotionProps = {}) {
  return (
    <RadioGroup {...options} defaultValue="public" aria-label="Visibility">
      <label>
        <RadioGroupItem value="public" /> Public
      </label>
      <label>
        <RadioGroupItem value="private" /> Private
      </label>
    </RadioGroup>
  )
}
