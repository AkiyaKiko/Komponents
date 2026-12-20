import type { ButtonProps } from '../button/button'
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from './collapsible'
import type { MotionProps } from '../../lib/motion'
export function CollapsibleExample({
  triggerButton,
  defaultOpen = false,
  disabled = false,
  ...options
}: { triggerButton?: ButtonProps } & MotionProps & {
    defaultOpen?: boolean
    disabled?: boolean
  } = {}) {
  return (
    <Collapsible defaultOpen={defaultOpen} disabled={disabled}>
      <CollapsibleTrigger children="Project details" {...triggerButton} />
      <CollapsibleContent {...options}>Last edited yesterday.</CollapsibleContent>
    </Collapsible>
  )
}
