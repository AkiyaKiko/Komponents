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
      size: {
        sm: 'px-2 py-0.5 text-sm',
        md: 'px-3 py-1 text-base',
      },
    },
    defaultVariants: { variant: 'neutral', size: 'sm' },
  },
)

export type BadgeProps = MotionProps & ComponentPropsWithRef<'span'> & VariantProps<typeof styles>

export function Badge({ variant, size, className, ...props }: BadgeProps) {
  return <span {...motionProps(props)} className={cn(styles({ variant, size }), className)} />
}
