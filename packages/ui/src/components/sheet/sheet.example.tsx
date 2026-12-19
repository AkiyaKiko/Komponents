import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from './sheet'
import type { MotionProps } from '../../lib/motion'
export function SheetExample(options: MotionProps = {}) {
  return (
    <Sheet>
      <SheetTrigger>View details</SheetTrigger>
      <SheetContent {...options}>
        <SheetTitle>Project details</SheetTitle>
        <SheetDescription>A personal library of React components.</SheetDescription>
        <div style={{ display: 'flex', gap: 8 }}>
          <SheetClose>Close</SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  )
}
