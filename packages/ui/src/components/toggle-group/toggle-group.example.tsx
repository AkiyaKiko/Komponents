import { ToggleGroup, ToggleGroupItem } from './toggle-group'
import type { MotionProps } from '../../lib/motion'
export function ToggleGroupExample({
  multiple = false,
  ...options
}: MotionProps & { allowEmpty?: boolean; multiple?: boolean } = {}) {
  return (
    <ToggleGroup
      {...options}
      {...(multiple
        ? { type: 'multiple' as const, defaultValue: ['center'] }
        : { type: 'single' as const, defaultValue: 'center' })}
      aria-label="Alignment"
    >
      {['Left', 'Center', 'Right'].map((v) => (
        <ToggleGroupItem key={v} value={v.toLowerCase()}>
          {v}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
