import type { ComponentPropsWithRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/cn.js'

const styles = cva('komponents box-border flex', {
  variants: {
    direction: { vertical: 'flex-col', horizontal: 'flex-row' },
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
    },
    gap: { none: 'gap-0', sm: 'gap-2', md: 'gap-4', lg: 'gap-6' },
  },
  defaultVariants: { direction: 'vertical', align: 'stretch', gap: 'md' },
})

export type StackProps = ComponentPropsWithRef<'div'> & VariantProps<typeof styles>

export function Stack({ direction, align, gap, className, ...props }: StackProps) {
  return <div {...props} className={cn(styles({ direction, align, gap }), className)} />
}
