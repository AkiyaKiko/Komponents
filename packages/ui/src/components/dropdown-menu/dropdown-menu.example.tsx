import type { ButtonProps } from '../button/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from './dropdown-menu'
import type { DropdownMenuContentProps } from './dropdown-menu'
export function DropdownMenuExample({
  triggerButton,
  ...options
}: { triggerButton?: ButtonProps } & DropdownMenuContentProps = {}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger children="Actions" {...triggerButton} />
      <DropdownMenuContent {...options}>
        <DropdownMenuItem asChild>
          <a href="#button">Button</a>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <a href="#input">Input</a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
