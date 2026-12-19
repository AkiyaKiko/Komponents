import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './tooltip'
import type { MotionProps } from '../../lib/motion'
export function TooltipExample(options: MotionProps = {}) {
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger>Hover or focus</TooltipTrigger>
        <TooltipContent {...options}>Save changes</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
