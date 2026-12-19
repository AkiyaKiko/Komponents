import type { ComponentPropsWithRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { motionProps, type LayoutProps, layoutClasses, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

const styles = cva('komponents box-border mx-auto w-full', {
  variants: {
    size: { sm: 'max-w-160', md: 'max-w-240', lg: 'max-w-300', full: 'max-w-full' },
    gutter: { none: 'px-0', sm: 'px-3', md: 'px-5', lg: 'px-8' },
  },
  defaultVariants: { size: 'lg', gutter: 'md' },
})

export type ContainerProps = LayoutProps &
  MotionProps &
  ComponentPropsWithRef<'div'> &
  VariantProps<typeof styles>

export function Container({
  size,
  gutter,
  className,
  direction,
  align,
  justify,
  gap,
  textAlign,
  ...props
}: ContainerProps) {
  return (
    <div
      {...motionProps(props)}
      className={cn(
        styles({ size, gutter }),
        layoutClasses({ direction, align, justify, gap, textAlign }),
        className,
      )}
    />
  )
}
