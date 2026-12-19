import { Alert, AlertTitle, AlertDescription } from './alert'
import type { AlertProps } from './alert'
export function AlertExample(options: AlertProps = {}) {
  return (
    <Alert {...options}>
      <AlertTitle>Project update</AlertTitle>
      <AlertDescription>Check the latest changes before publishing.</AlertDescription>
    </Alert>
  )
}
