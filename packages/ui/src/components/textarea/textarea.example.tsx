import { Textarea } from './textarea'
import type { TextareaProps } from './textarea'
export function TextareaExample(options: TextareaProps = {}) {
  return <Textarea {...options} aria-label="Notes" />
}
