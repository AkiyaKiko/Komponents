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
}: DialogContentProps & DialogLayoutProps = {}) {
  return (
    <Dialog>
      <DialogTrigger>Open dialog</DialogTrigger>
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
          <DialogClose>Back</DialogClose>
          <DialogClose>Done</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
