import { ToggleGroup, ToggleGroupItem } from './toggle-group'
import type { MotionProps } from '../../lib/motion'
export function ToggleGroupExample(options: MotionProps & { allowEmpty?: boolean } = {}) {
  return (
    <ToggleGroup {...options} type="single" defaultValue="center" aria-label="Alignment">
      {['Left', 'Center', 'Right'].map((v) => (
        <ToggleGroupItem key={v} value={v.toLowerCase()}>
          {v}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
