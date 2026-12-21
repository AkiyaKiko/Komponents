import type { ComponentPropsWithRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

const styles = cva(
  'komponents box-border inline-flex items-center gap-1 rounded-sm font-sans font-medium leading-normal',
  {
    variants: {
      variant: {
        neutral: 'bg-secondary text-secondary-foreground',
        primary: 'bg-accent text-accent-foreground',
        success: 'bg-success-subtle text-success',
        warning: 'bg-warning-subtle text-warning',
        info: 'bg-info-subtle text-info',
        destructive: 'bg-danger-subtle text-danger',
      },
      shape: { rounded: 'rounded-sm', pill: 'rounded-full' },
      size: { xs: 'px-1.5 py-0.5 text-xs', sm: 'px-2 py-0.5 text-sm', md: 'px-3 py-1 text-base' },
    },
    defaultVariants: { variant: 'neutral', size: 'sm' },
  },
)

export type BadgeProps = MotionProps &
  ComponentPropsWithRef<'span'> &
  VariantProps<typeof styles> & { appearance?: 'soft' | 'outline' | 'solid' }

export function Badge({
  variant,
  appearance = 'soft',
  shape,
  size,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      {...motionProps(props)}
      className={cn(
        styles({ variant, size, shape }),
        'max-w-full [overflow-wrap:anywhere]',
        appearance === 'solid' && 'k-solid-badge',
        appearance === 'outline' && 'border border-solid border-current bg-transparent',
        appearance === 'solid' &&
          {
            neutral: 'bg-foreground text-background',
            primary: 'bg-primary text-primary-foreground',
            success: 'bg-success text-background',
            info: 'bg-info text-background',
            warning: 'bg-warning text-background',
            destructive: 'bg-danger text-background',
          }[variant ?? 'neutral'],
        className,
      )}
    />
  )
}
