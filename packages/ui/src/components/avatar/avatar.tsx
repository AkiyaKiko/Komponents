'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Avatar as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type AvatarProps = MotionProps & Props<typeof UI.Root>
export function Avatar({ className, ...props }: AvatarProps) {
  return (
    <UI.Root
      {...motionProps(props)}
      className={cn(
        'komponents relative inline-flex size-12 shrink-0 overflow-hidden rounded-full',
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
      className={cn('komponents size-full object-cover', className)}
    />
  )
}
export type AvatarFallbackProps = MotionProps & Props<typeof UI.Fallback>
export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <UI.Fallback
      {...motionProps(props)}
      className={cn(
        'komponents flex size-full items-center justify-center bg-accent text-accent-foreground font-semibold',
        className,
      )}
    />
  )
}
