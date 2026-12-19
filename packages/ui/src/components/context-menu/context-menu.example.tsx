import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
} from './context-menu'
import type { MotionProps } from '../../lib/motion'
export function ContextMenuExample(options: MotionProps = {}) {
  return (
    <ContextMenu>
      <ContextMenuTrigger>Right click here</ContextMenuTrigger>
      <ContextMenuContent {...options}>
        <ContextMenuItem asChild>
          <a href="#button">Button</a>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem asChild>
          <a href="#input">Input</a>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
