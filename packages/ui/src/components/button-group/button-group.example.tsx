import { ButtonGroup } from './button-group'
import type { MotionProps } from '../../lib/motion'
export function ButtonGroupExample(options: MotionProps = {}) {
  return (
    <ButtonGroup {...options} aria-label="Choose a view">
      <label>
        <input type="radio" name="view" defaultChecked />
        List
      </label>
      <label>
        <input type="radio" name="view" />
        Grid
      </label>
    </ButtonGroup>
  )
}
