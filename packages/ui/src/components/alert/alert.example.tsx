import { Alert, AlertTitle, AlertDescription } from './alert'
import type { MotionProps } from '../../lib/motion'
export function AlertExample(options: MotionProps = {}) {
  return (
    <Alert {...options} variant="success">
      <AlertTitle>Saved</AlertTitle>
      <AlertDescription>Your changes are up to date.</AlertDescription>
    </Alert>
  )
}
