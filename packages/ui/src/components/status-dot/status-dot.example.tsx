import { StatusDot } from './status-dot'
import type { StatusDotProps } from './status-dot'
export function StatusDotExample({
  label = 'Connected',
  dotOnly = false,
  ...options
}: StatusDotProps & { label?: string; dotOnly?: boolean } = {}) {
  return (
    <StatusDot {...options} aria-label={dotOnly ? label : undefined}>
      {dotOnly ? undefined : label}
    </StatusDot>
  )
}
