import { Progress } from './progress'
import type { MotionProps } from '../../lib/motion'
export function ProgressExample(options: MotionProps = {}) {
  return <Progress {...options} value={65} aria-label="Upload" style={{ width: 240 }} />
}
