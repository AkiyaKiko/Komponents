import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from './alert-dialog'
import type { MotionProps } from '../../lib/motion'
export function AlertDialogExample(options: MotionProps = {}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger>Remove draft</AlertDialogTrigger>
      <AlertDialogContent {...options}>
        <AlertDialogTitle>Remove this draft?</AlertDialogTitle>
        <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
        <div style={{ display: 'flex', gap: 8 }}>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Confirm</AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
