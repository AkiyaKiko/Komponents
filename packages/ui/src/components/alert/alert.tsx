import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
const tones = {
  info: 'bg-info-subtle text-info',
  success: 'bg-success-subtle text-success',
  warning: 'bg-warning-subtle text-warning',
  destructive: 'bg-danger-subtle text-danger',
}
export type AlertProps = MotionProps & Props<'div'> & { variant?: keyof typeof tones }
export function Alert({ className, variant = 'info', ...props }: AlertProps) {
  return (
    <div
      role={variant === 'destructive' ? 'alert' : 'status'}
      {...motionProps(props)}
      className={cn('komponents rounded-md px-5 py-4', tones[variant], className)}
    />
  )
}
export type AlertTitleProps = MotionProps & Props<'strong'>
export function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <strong {...motionProps(props)} className={cn('komponents block font-semibold', className)} />
  )
}
export type AlertDescriptionProps = MotionProps & Props<'div'>
export function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return <div {...motionProps(props)} className={cn('komponents mt-1 text-sm', className)} />
}
