import type { ComponentPropsWithRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/cn.js'

const styles = cva('komponents box-border grid', {
  variants: {
    columns: { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' },
    gap: { none: 'gap-0', sm: 'gap-2', md: 'gap-4', lg: 'gap-6' },
  },
  defaultVariants: { columns: 2, gap: 'md' },
})

export type GridProps = ComponentPropsWithRef<'div'> & VariantProps<typeof styles>

export function Grid({ columns, gap, className, ...props }: GridProps) {
  return <div {...props} className={cn(styles({ columns, gap }), className)} />
}
