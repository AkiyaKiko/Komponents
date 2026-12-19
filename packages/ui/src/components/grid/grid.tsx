import type { ComponentPropsWithRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { listProps, type StaggerProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

const styles = cva('komponents box-border grid', {
  variants: {
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
    },
    justify: {
      start: 'justify-items-start',
      center: 'justify-items-center',
      end: 'justify-items-end',
      stretch: 'justify-items-stretch',
    },
    columns: { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' },
    gap: { none: 'gap-0', sm: 'gap-2', md: 'gap-4', lg: 'gap-6' },
  },
  defaultVariants: { columns: 2, gap: 'md' },
})

export type GridProps = StaggerProps &
  MotionProps &
  ComponentPropsWithRef<'div'> &
  VariantProps<typeof styles>

export function Grid({ columns, gap, align, justify, className, ...props }: GridProps) {
  return (
    <div
      {...listProps(props)}
      className={cn(styles({ columns, gap, align, justify }), className)}
    />
  )
}
