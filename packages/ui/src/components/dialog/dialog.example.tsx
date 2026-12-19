import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from './dialog'
import type { MotionProps } from '../../lib/motion'
export function DialogExample(options: MotionProps = {}) {
  return (
    <Dialog>
      <DialogTrigger>Open dialog</DialogTrigger>
      <DialogContent {...options}>
        <DialogTitle>Project details</DialogTitle>
        <DialogDescription>A personal library of React components.</DialogDescription>
        <div style={{ display: 'flex', gap: 8 }}>
          <DialogClose>Close</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}
