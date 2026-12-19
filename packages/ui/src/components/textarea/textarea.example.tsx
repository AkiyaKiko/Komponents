import { Textarea } from './textarea'
import type { MotionProps } from '../../lib/motion'
export function TextareaExample(options: MotionProps = {}) {
  return <Textarea {...options} aria-label="Notes" placeholder="Write a note…" rows={4} />
}
