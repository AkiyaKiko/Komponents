import type { ComponentPropsWithRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

const styles = cva(
  'komponents box-border m-0 block w-full min-w-0 rounded-md border border-solid border-field-border bg-card font-sans text-foreground shadow-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
  {
    variants: {
      variant: {
        outline: '',
        soft: 'border-transparent bg-muted shadow-none',
        underline: 'border-0 border-b rounded-none bg-transparent shadow-none',
      },
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-11 px-3 text-base',
        lg: 'h-13 px-4 text-lg',
      },
    },
    defaultVariants: { size: 'md', variant: 'outline' },
  },
)

export type InputProps = MotionProps &
  Omit<ComponentPropsWithRef<'input'>, 'size'> &
  VariantProps<typeof styles>

export function Input({ size, variant, className, type = 'text', ...props }: InputProps) {
  return (
    <input
      {...motionProps(props)}
      type={type}
      className={cn(styles({ size, variant }), className)}
    />
  )
}
