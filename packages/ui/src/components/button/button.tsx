import type { ComponentPropsWithRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

const styles = cva(
  'komponents box-border m-0 inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-solid border-transparent font-sans font-medium leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring enabled:active:opacity-85 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground shadow-sm enabled:hover:bg-primary-hover',
        secondary: 'bg-secondary text-secondary-foreground enabled:hover:bg-secondary-hover',
        outline: 'border-field-border bg-card text-foreground shadow-sm enabled:hover:bg-muted',
        ghost: 'bg-transparent text-foreground enabled:hover:bg-secondary',
        destructive:
          'bg-destructive text-destructive-foreground shadow-sm enabled:hover:bg-destructive-hover',
        link: 'bg-transparent text-accent-foreground underline-offset-4 enabled:hover:underline',
      },
      size: {
        sm: 'h-9 px-3 py-0 text-sm',
        md: 'h-11 px-5 py-0 text-base',
        lg: 'h-13 px-6 py-0 text-lg',
        icon: 'size-11 p-0 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export type ButtonProps = MotionProps &
  ComponentPropsWithRef<'button'> &
  VariantProps<typeof styles> & {
    /** Locks the button while preserving its accessible name. */
    loading?: boolean
  }

export function Button({
  variant,
  size,
  className,
  disabled,
  loading = false,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...motionProps(props)}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || props['aria-busy']}
      className={cn(styles({ variant, size }), className)}
    >
      {loading && (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className={cn(
            'komponents inline-block',
            props.motion !== false && 'motion-safe:animate-spin',
          )}
          aria-hidden="true"
        >
          <path
            d="M8 2a6 6 0 1 1-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
      {loading && size === 'icon' ? null : children}
    </button>
  )
}
