import type { ComponentPropsWithRef as Props, ReactNode } from 'react'
import { cn } from '../../lib/cn.js'
import { listProps, motionProps, type MotionProps, type StaggerProps } from '../../lib/motion.js'

export type ListProps = MotionProps &
  StaggerProps &
  (({ ordered?: false } & Props<'ul'>) | ({ ordered: true } & Props<'ol'>)) & {
    variant?: 'plain' | 'divided' | 'cards'
    size?: 'sm' | 'md'
    gap?: 'none' | 'sm' | 'md' | 'lg'
  }
export function List({
  ordered,
  variant = 'plain',
  size = 'md',
  gap = variant === 'divided' ? 'none' : 'sm',
  className,
  ref,
  ...props
}: ListProps) {
  const common = {
    ...listProps(props),
    'data-k-list-style': variant,
    'data-k-density': size,
    className: cn(
      'komponents grid min-w-0 list-none p-0 m-0 text-foreground',
      size === 'sm' ? 'text-sm' : 'text-base',
      { none: 'gap-0', sm: 'gap-2', md: 'gap-4', lg: 'gap-6' }[gap],
      className,
    ),
  }
  return ordered ? <ol {...common} ref={ref} /> : <ul {...common} ref={ref} />
}
export type ListItemProps = MotionProps &
  Omit<Props<'li'>, 'title' | 'onClick'> & {
    leading?: ReactNode
    title?: ReactNode
    description?: ReactNode
    trailing?: ReactNode
    selected?: boolean
    disabled?: boolean
    truncate?: boolean
    href?: string
    onClick?: React.MouseEventHandler<HTMLElement>
  }
export function ListItem({
  leading,
  title,
  description,
  trailing,
  selected,
  disabled,
  truncate,
  href,
  onClick,
  children,
  className,
  ...props
}: ListItemProps) {
  const body = (
    <>
      {leading}
      <span className="komponents grow min-w-0">
        {title != null && (
          <span className={cn('komponents block font-medium', truncate && 'truncate')}>
            {title}
          </span>
        )}
        {description != null && (
          <span
            className={cn('komponents block text-sm text-muted-foreground', truncate && 'truncate')}
          >
            {description}
          </span>
        )}
        {children}
      </span>
    </>
  )
  const flow = 'komponents flex min-w-0 flex-1 items-center gap-3 [overflow-wrap:anywhere]'
  const action = cn(
    flow,
    'komponents p-0 bg-transparent border-0 text-left [font:inherit] text-inherit no-underline rounded-sm focus-visible:outline-2 focus-visible:outline-ring',
    !disabled && 'cursor-pointer hover:text-accent-foreground',
  )
  return (
    <li
      {...motionProps(props)}
      data-k-item=""
      aria-disabled={disabled || undefined}
      aria-current={selected || undefined}
      className={cn(
        'komponents flex min-w-0 items-center gap-2',
        selected && 'bg-accent text-accent-foreground',
        disabled && 'opacity-50',
        className,
      )}
    >
      {href != null ? (
        <a
          href={disabled ? undefined : href}
          aria-disabled={disabled}
          className={action}
          onClick={disabled ? undefined : onClick}
        >
          {body}
        </a>
      ) : onClick ? (
        <button type="button" disabled={disabled} onClick={onClick} className={action}>
          {body}
        </button>
      ) : (
        <div className={flow}>{body}</div>
      )}
      {trailing != null && (
        <div className="komponents min-w-0 max-w-1/2 [overflow-wrap:anywhere]">{trailing}</div>
      )}
    </li>
  )
}
