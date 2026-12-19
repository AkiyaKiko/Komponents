import type { ComponentPropsWithRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  listProps,
  alignment,
  type LayoutProps,
  type StaggerProps,
  type MotionProps,
} from '../../lib/motion.js'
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

export type StackProps = Pick<LayoutProps, 'justify'> &
  StaggerProps &
  MotionProps &
  ComponentPropsWithRef<'div'> &
  VariantProps<typeof styles>

export function Stack({ direction, align, gap, justify, className, ...props }: StackProps) {
  return (
    <div
      {...listProps(props)}
      className={cn(styles({ direction, align, gap }), justify && alignment[justify], className)}
    />
  )
}
