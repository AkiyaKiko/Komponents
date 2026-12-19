import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from './sheet'
import type { SheetContentProps } from './sheet'
import type { DialogLayoutProps } from '../../lib/dialog-layout.example'
export function SheetExample({
  textAlign,
  textDirection,
  textItems,
  textJustify,
  textGap,
  buttonDirection,
  buttonAlign,
  buttonJustify,
  buttonGap,
  ...options
}: SheetContentProps & DialogLayoutProps = {}) {
  return (
    <Sheet>
      <SheetTrigger>View details</SheetTrigger>
      <SheetContent {...options}>
        <SheetHeader
          textAlign={textAlign}
          direction={textDirection}
          align={textItems}
          justify={textJustify}
          gap={textGap}
        >
          <SheetTitle>Project details</SheetTitle>
          <SheetDescription>A personal library of React components.</SheetDescription>
        </SheetHeader>
        <SheetFooter
          direction={buttonDirection}
          align={buttonAlign}
          justify={buttonJustify}
          gap={buttonGap}
        >
          <SheetClose>Back</SheetClose>
          <SheetClose>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
