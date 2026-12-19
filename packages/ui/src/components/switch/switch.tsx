'use client'
import type { ComponentPropsWithRef as Props } from 'react'
import { Switch as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type SwitchProps = MotionProps & Props<typeof UI.Root>
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <UI.Root
      {...motionProps(props)}
      className={cn(
        'komponents inline-flex align-middle items-center w-11 h-6 p-0.5 border-0 rounded-full bg-muted-foreground cursor-pointer data-[state=checked]:bg-primary focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        className,
      )}
    >
      <UI.Thumb
        data-k-thumb=""
        className="komponents block size-5 rounded-full bg-card shadow-sm data-[state=checked]:translate-x-5"
      />
    </UI.Root>
  )
}
