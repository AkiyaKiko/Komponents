'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Avatar as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { StatusDot, type StatusDotProps } from '../status-dot/status-dot.js'
import { cn } from '../../lib/cn.js'
export type AvatarProps = MotionProps & Props<typeof UI.Root> & { size?: 'xs' | 'sm' | 'md' | 'lg' }
export function Avatar({ size = 'md', className, ...props }: AvatarProps) {
  return (
    <UI.Root
      {...motionProps(props)}
      className={cn(
        'komponents relative inline-flex shrink-0 rounded-full',
        { xs: 'size-6 text-xs', sm: 'size-8 text-sm', md: 'size-12', lg: 'size-16 text-lg' }[size],
        className,
      )}
    />
  )
}
export type AvatarImageProps = MotionProps & Props<typeof UI.Image>
export function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <UI.Image
      {...motionProps(props)}
      className={cn('komponents rounded-full size-full object-cover', className)}
    />
  )
}
export type AvatarFallbackProps = MotionProps & Props<typeof UI.Fallback>
export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <UI.Fallback
      {...motionProps(props)}
      className={cn(
        'komponents flex rounded-full size-full items-center justify-center bg-accent text-accent-foreground font-semibold',
        className,
      )}
    />
  )
}

const corners = {
  'bottom-right': 'bottom-0 right-0',
  'top-right': 'top-0 right-0',
  'top-left': 'top-0 left-0',
  'bottom-left': 'bottom-0 left-0',
}
export type AvatarStatusProps = StatusDotProps & { position?: keyof typeof corners }
export function AvatarStatus({
  position = 'bottom-right',
  className,
  ...props
}: AvatarStatusProps) {
  return (
    <StatusDot
      ring
      {...props}
      className={cn('komponents absolute z-10', corners[position], className)}
    />
  )
}
