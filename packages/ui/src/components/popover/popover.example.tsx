import type { ButtonProps } from '../button/button'
import { Popover, PopoverTrigger, PopoverContent } from './popover'
import type { PopoverContentProps } from './popover'
export function PopoverExample({
  triggerButton,
  ...options
}: { triggerButton?: ButtonProps } & PopoverContentProps = {}) {
  return (
    <Popover>
      <PopoverTrigger children="More info" {...triggerButton} />
      <PopoverContent {...options}>Editable React source code.</PopoverContent>
    </Popover>
  )
}
