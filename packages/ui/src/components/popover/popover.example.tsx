import { Popover, PopoverTrigger, PopoverContent } from './popover'
import type { PopoverContentProps } from './popover'
export function PopoverExample(options: PopoverContentProps = {}) {
  return (
    <Popover>
      <PopoverTrigger>More info</PopoverTrigger>
      <PopoverContent {...options}>Editable React source code.</PopoverContent>
    </Popover>
  )
}
