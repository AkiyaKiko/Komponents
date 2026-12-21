import type { ComponentPropsWithRef as Props, ReactNode } from 'react'
import { cn } from '../../lib/cn.js'
import { motionProps, type MotionProps } from '../../lib/motion.js'

export type EmptyProps = Omit<Props<'div'>, 'title'> &
  MotionProps & {
    icon?: ReactNode
    media?: ReactNode
    title?: ReactNode
    description?: ReactNode
    action?: ReactNode
    size?: 'compact' | 'default'
    layout?: 'horizontal' | 'vertical'
    align?: 'start' | 'center' | 'end'
    fill?: boolean
  }
export function Empty({
  icon,
  media,
  title,
  description,
  action,
  size = 'default',
  layout = 'vertical',
  align = 'center',
  fill,
  children,
  className,
  ...props
}: EmptyProps) {
  const row = layout === 'horizontal'
  return (
    <div
      {...motionProps(props)}
      className={cn(
        'komponents box-border flex min-w-0 max-w-full text-foreground [overflow-wrap:anywhere] [&>*]:max-w-full',
        fill && 'h-full w-full',
        size === 'compact' ? 'p-2 gap-2 text-sm' : 'p-6 gap-4 text-base',
        row ? 'flex-wrap items-center' : 'flex-col justify-center',
        { start: 'text-left', center: 'text-center', end: 'text-right' }[align],
        row
          ? { start: 'justify-start', center: 'justify-center', end: 'justify-end' }[align]
          : { start: 'items-start', center: 'items-center', end: 'items-end' }[align],
        className,
      )}
    >
      {media ?? icon}
      {(title != null || description != null || children != null) && (
        <div className="komponents grid min-w-0 gap-1">
          {title != null && <div className="komponents font-semibold">{title}</div>}
          {description != null && (
            <div className="komponents text-muted-foreground text-sm">{description}</div>
          )}
          {children}
        </div>
      )}
      {action}
    </div>
  )
}
