import type { ButtonProps } from '../button/button'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from './dialog'
import type { DialogContentProps } from './dialog'
import type { DialogLayoutProps } from '../../lib/dialog-layout.example'
export function DialogExample({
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
} & DialogContentProps &
  DialogLayoutProps = {}) {
  return (
    <Dialog>
      <DialogTrigger children="Open dialog" {...triggerButton} />
      <DialogContent {...options}>
        <DialogHeader
          textAlign={textAlign}
          direction={textDirection}
          align={textItems}
          justify={textJustify}
          gap={textGap}
        >
          <DialogTitle>Project details</DialogTitle>
          <DialogDescription>A personal library of React components.</DialogDescription>
        </DialogHeader>
        <DialogFooter
          direction={buttonDirection}
          align={buttonAlign}
          justify={buttonJustify}
          gap={buttonGap}
        >
          <DialogClose children="Back" {...secondaryButton} />
          <DialogClose variant="primary" children="Done" {...primaryButton} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
