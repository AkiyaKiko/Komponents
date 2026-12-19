import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from './select'
import type { MotionProps } from '../../lib/motion'
export function SelectExample(options: MotionProps = {}) {
  return (
    <Select defaultValue="design">
      <SelectTrigger aria-label="Team">
        <SelectValue />
      </SelectTrigger>
      <SelectContent {...options}>
        <SelectItem value="design">Design</SelectItem>
        <SelectItem value="engineering">Engineering</SelectItem>
      </SelectContent>
    </Select>
  )
}
