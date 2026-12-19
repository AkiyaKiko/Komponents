import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, listProps, type StaggerProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
const sweeps = {
  'left-to-right': [90, '110%', '0%'],
  'right-to-left': [270, '-110%', '0%'],
  'top-to-bottom': [180, '0%', '110%'],
  'bottom-to-top': [0, '0%', '-110%'],
  'down-right': [135, '110%', '110%'],
  'down-left': [225, '-110%', '110%'],
  'up-right': [45, '110%', '-110%'],
  'up-left': [315, '-110%', '-110%'],
} as const
export type SkeletonProps = MotionProps &
  Props<'div'> & {
    effect?: 'shimmer' | 'wave'
    direction?: keyof typeof sweeps
    cycleDuration?: number
  }
export function Skeleton({
  className,
  effect = 'shimmer',
  direction = 'left-to-right',
  cycleDuration = 1500,
  style,
  ...props
}: SkeletonProps) {
  const [angle, x, y] = sweeps[direction]
  return (
    <div
      aria-hidden="true"
      data-k-sweep={props.motion === false ? undefined : effect}
      {...motionProps({
        ...props,
        style: {
          ...style,
          ...{
            '--k-angle': angle + 'deg',
            '--k-x': x,
            '--k-y': y,
            '--k-cycle': Math.max(1, cycleDuration) + 'ms',
          },
        },
      })}
      className={cn(
        'komponents relative overflow-hidden bg-secondary rounded-md h-5 w-full',
        className,
      )}
    />
  )
}

export type SkeletonGroupProps = MotionProps & StaggerProps & Props<'div'>
export function SkeletonGroup({ className, ...props }: SkeletonGroupProps) {
  return (
    <div
      data-k-skeleton-group=""
      {...listProps(props)}
      className={cn('komponents grid gap-3', className)}
    />
  )
}
