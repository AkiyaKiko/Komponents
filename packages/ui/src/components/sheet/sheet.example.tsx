import type { ButtonProps } from '../button/button'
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
  triggerButton,
  primaryButton,
  secondaryButton,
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
}: {
  triggerButton?: ButtonProps
  primaryButton?: ButtonProps
  secondaryButton?: ButtonProps
} & SheetContentProps &
  DialogLayoutProps = {}) {
  return (
    <Sheet>
      <SheetTrigger children="View details" {...triggerButton} />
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
          <SheetClose children="Back" {...secondaryButton} />
          <SheetClose variant="primary" children="Done" {...primaryButton} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
