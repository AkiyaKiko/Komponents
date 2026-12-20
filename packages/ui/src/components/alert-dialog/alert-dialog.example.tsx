import type { ButtonProps } from '../button/button'
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from './alert-dialog'
import type { AlertDialogContentProps } from './alert-dialog'
import type { DialogLayoutProps } from '../../lib/dialog-layout.example'
export function AlertDialogExample({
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
} & AlertDialogContentProps &
  DialogLayoutProps = {}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger children="Remove draft" {...triggerButton} />
      <AlertDialogContent {...options}>
        <AlertDialogHeader
          textAlign={textAlign}
          direction={textDirection}
          align={textItems}
          justify={textJustify}
          gap={textGap}
        >
          <AlertDialogTitle>Remove this draft?</AlertDialogTitle>
          <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter
          direction={buttonDirection}
          align={buttonAlign}
          justify={buttonJustify}
          gap={buttonGap}
        >
          <AlertDialogCancel children="Cancel" {...secondaryButton} />
          <AlertDialogAction children="Confirm" {...primaryButton} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
