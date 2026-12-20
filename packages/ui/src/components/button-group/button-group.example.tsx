import { ButtonGroup } from './button-group'
import type { MotionProps } from '../../lib/motion'
export function ButtonGroupExample({
  initialView = 'list',
  disabled = false,
  vertical = false,
  ...options
}: MotionProps & { initialView?: string; disabled?: boolean; vertical?: boolean } = {}) {
  return (
    <ButtonGroup
      {...options}
      style={{ flexDirection: vertical ? 'column' : 'row' }}
      aria-label="Choose a view"
    >
      <label>
        <input
          type="radio"
          name="view"
          disabled={disabled}
          defaultChecked={initialView === 'list'}
        />
        List
      </label>
      <label>
        <input
          type="radio"
          name="view"
          disabled={disabled}
          defaultChecked={initialView === 'grid'}
        />
        Grid
      </label>
    </ButtonGroup>
  )
}
