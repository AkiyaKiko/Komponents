import { HoverCard, HoverCardTrigger, HoverCardContent } from './hover-card'
import type { HoverCardContentProps } from './hover-card'
export function HoverCardExample({
  openDelay = 400,
  closeDelay = 180,
  ...options
}: HoverCardContentProps & { openDelay?: number; closeDelay?: number } = {}) {
  return (
    <HoverCard openDelay={openDelay} closeDelay={closeDelay}>
      <HoverCardTrigger href="#avatar">@akiya</HoverCardTrigger>
      <HoverCardContent {...options}>Designer and developer</HoverCardContent>
    </HoverCard>
  )
}
