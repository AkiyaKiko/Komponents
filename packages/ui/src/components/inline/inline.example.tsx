import { Inline } from './inline'
import type { InlineProps } from './inline'
export function InlineExample(options: InlineProps = {}) {
  return (
    <Inline {...options} style={{ width: '100%', minHeight: 130 }}>
      <span>Design</span>
      <span>Code</span>
      <span>Ship</span>
    </Inline>
  )
}
