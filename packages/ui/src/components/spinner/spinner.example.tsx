import { Spinner } from './spinner'
import type { SpinnerProps } from './spinner'
export function SpinnerExample(options: SpinnerProps = {}) {
  return <Spinner style={{ width: 40, height: 40 }} {...options} aria-label="Saving" />
}
