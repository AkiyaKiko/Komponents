import { Collapsible, CollapsibleTrigger, CollapsibleContent } from './collapsible'
import type { MotionProps } from '../../lib/motion'
export function CollapsibleExample(options: MotionProps = {}) {
  return (
    <Collapsible>
      <CollapsibleTrigger>Project details</CollapsibleTrigger>
      <CollapsibleContent {...options}>Last edited yesterday.</CollapsibleContent>
    </Collapsible>
  )
}
