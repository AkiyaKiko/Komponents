import { Popover, PopoverTrigger, PopoverContent } from './popover'
import type { MotionProps } from '../../lib/motion'
export function PopoverExample(options: MotionProps = {}) {
  return (
    <Popover>
      <PopoverTrigger>More info</PopoverTrigger>
      <PopoverContent {...options}>Editable React source code.</PopoverContent>
    </Popover>
  )
}
