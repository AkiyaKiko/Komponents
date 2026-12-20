import { Field, type FieldProps } from './field'
export function FieldExample(options: Partial<FieldProps> = {}) {
  return (
    <Field
      label="Email"
      hint="Used for notifications."
      placeholder="Enter your email"
      type="email"
      {...options}
    />
  )
}
