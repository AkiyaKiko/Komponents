import { Alert, AlertTitle, AlertDescription } from './alert'
import type { AlertProps } from './alert'
export function AlertExample({
  heading = 'Project update',
  description = 'Check the latest changes before publishing.',
  ...options
}: AlertProps & { heading?: string; description?: string } = {}) {
  return (
    <Alert {...options}>
      <AlertTitle>{heading}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  )
}
