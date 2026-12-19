import type { ComponentPropsWithRef as Props } from 'react'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type SpinnerProps = MotionProps &
  Props<'svg'> & { variant?: 'ring' | 'dots' | 'pulse' | 'orbit'; cycleDuration?: number }
export function Spinner({
  className,
  variant = 'ring',
  cycleDuration = 1000,
  style,
  ...props
}: SpinnerProps) {
  return (
    <svg
      role="status"
      aria-label="Loading"
      viewBox="0 0 24 24"
      fill="none"
      data-k-spinner={props.motion === false ? undefined : variant}
      {...motionProps({
        ...props,
        style: { ...style, ...{ '--k-cycle': Math.max(1, cycleDuration) + 'ms' } },
      })}
      className={cn('komponents size-6 text-primary', className)}
    >
      {variant === 'dots' ? (
        [4, 12, 20].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy="12"
            r="2.65"
            fill="currentColor"
            style={{ animationDelay: ((i - 3) * cycleDuration) / 6 + 'ms' }}
          />
        ))
      ) : variant === 'pulse' ? (
        <>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="3.5" fill="currentColor" />
        </>
      ) : (
        <path
          d={variant === 'orbit' ? 'M6 5.3a9 9 0 0 1 12 0' : 'M12 3a9 9 0 1 1-9 9'}
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}
