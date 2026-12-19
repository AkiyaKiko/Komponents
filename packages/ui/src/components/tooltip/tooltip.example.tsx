import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './tooltip'
import type { TooltipContentProps } from './tooltip'
export function TooltipExample({
  delayDuration = 200,
  ...options
}: TooltipContentProps & { delayDuration?: number } = {}) {
  return (
    <TooltipProvider delayDuration={delayDuration}>
      <Tooltip>
        <TooltipTrigger>Hover or focus</TooltipTrigger>
        <TooltipContent {...options}>Save changes</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
