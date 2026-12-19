import { Field } from './field'
import type { MotionProps } from '../../lib/motion'
export function FieldExample(options: MotionProps = {}) {
  return (
    <Field
      {...options}
      label="Email"
      hint="Used for notifications."
      error="Enter a valid email."
      type="email"
      defaultValue="alex"
    />
  )
}
