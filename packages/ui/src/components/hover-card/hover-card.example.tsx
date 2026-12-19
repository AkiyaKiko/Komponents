import { HoverCard, HoverCardTrigger, HoverCardContent } from './hover-card'
import type { MotionProps } from '../../lib/motion'
export function HoverCardExample(options: MotionProps = {}) {
  return (
    <HoverCard>
      <HoverCardTrigger href="#avatar">@akiya</HoverCardTrigger>
      <HoverCardContent {...options}>Designer and developer</HoverCardContent>
    </HoverCard>
  )
}
