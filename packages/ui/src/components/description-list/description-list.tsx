'use client'
import { createContext, useContext } from 'react'
import type { ComponentPropsWithRef as Props, ReactNode } from 'react'
import { cn } from '../../lib/cn.js'
import { listProps, motionProps, type MotionProps, type StaggerProps } from '../../lib/motion.js'

const Placeholder = createContext<ReactNode>('—')
export type DescriptionListProps = Props<'dl'> &
  MotionProps &
  StaggerProps & {
    layout?: 'horizontal' | 'vertical'
    columns?: number
    labelWidth?: React.CSSProperties['width']
    align?: 'left' | 'center' | 'right'
    variant?: 'plain' | 'divided' | 'cards'
    size?: 'sm' | 'md'
    placeholder?: ReactNode
  }
export function DescriptionList({
  layout = 'horizontal',
  columns = 1,
  labelWidth = '35%',
  align = 'left',
  variant = 'plain',
  size = 'md',
  placeholder = '—',
  style,
  className,
  ...props
}: DescriptionListProps) {
  const count = Number.isFinite(columns) ? Math.max(1, Math.floor(columns)) : 1
  const width = typeof labelWidth === 'number' ? labelWidth + 'px' : labelWidth
  return (
    <Placeholder.Provider value={placeholder}>
      <dl
        {...listProps({
          ...props,
          style: {
            gridTemplateColumns:
              'repeat(auto-fit,minmax(min(100%, max(14rem, calc((100% + 1rem) / ' +
              count +
              ' - 1rem))),1fr))',
            ...{ '--k-label-width': width, '--k-value-align': align },
            ...style,
          },
        })}
        data-k-layout={layout}
        data-k-density={size}
        data-k-list-style={variant}
        className={cn(
          'komponents m-0 grid min-w-0 gap-x-4 text-foreground',
          variant === 'cards' && 'gap-y-2',
          size === 'sm' ? 'text-sm' : 'text-base',
          className,
        )}
      />
    </Placeholder.Provider>
  )
}
export type DescriptionItemProps = Omit<Props<'div'>, 'placeholder'> &
  MotionProps & { label: ReactNode; placeholder?: ReactNode; truncate?: boolean }
export function DescriptionItem({
  label,
  children,
  placeholder,
  truncate,
  className,
  ...props
}: DescriptionItemProps) {
  const fallback = useContext(Placeholder)
  return (
    <div
      {...motionProps(props)}
      data-k-item=""
      className={cn('komponents grid min-w-0 gap-1 [overflow-wrap:anywhere]', className)}
    >
      <dt className="komponents min-w-0 text-muted-foreground">{label}</dt>
      <dd
        className={cn('komponents m-0 min-w-0 whitespace-pre-wrap', truncate && 'truncate')}
        style={{ textAlign: 'var(--k-value-align)' as React.CSSProperties['textAlign'] }}
      >
        {children == null || children === ''
          ? placeholder === undefined
            ? fallback
            : placeholder
          : typeof children === 'boolean'
            ? String(children)
            : children}
      </dd>
    </div>
  )
}
