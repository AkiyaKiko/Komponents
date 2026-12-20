import type { ButtonProps } from '../button/button'
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './tooltip'
import type { TooltipContentProps } from './tooltip'
export function TooltipExample({
  triggerButton,
  delayDuration = 200,
  ...options
}: { triggerButton?: ButtonProps } & TooltipContentProps & { delayDuration?: number } = {}) {
  return (
    <TooltipProvider delayDuration={delayDuration}>
      <Tooltip>
        <TooltipTrigger children="Hover or focus" {...triggerButton} />
        <TooltipContent {...options}>Save changes</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
