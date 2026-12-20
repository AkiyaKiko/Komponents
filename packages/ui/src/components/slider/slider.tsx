'use client'
import { useState, type ComponentPropsWithRef as Props } from 'react'
import { Slider as UI } from 'radix-ui'

import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type SliderProps = MotionProps &
  Props<typeof UI.Root> & {
    labels?: string[]
    showValue?: boolean
    formatValue?: (value: number) => string
  }
export function Slider({
  labels,
  value,
  defaultValue,
  className,
  showValue = true,
  formatValue = String,
  onValueChange,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  ...props
}: SliderProps) {
  const [local, setLocal] = useState(defaultValue ?? [props.min ?? 0])
  const [dragging, setDragging] = useState(false)
  return (
    <UI.Root
      {...motionProps(props)}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (value === undefined) setLocal(next)
        onValueChange?.(next)
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        if (!event.defaultPrevented && !props.disabled && event.button === 0) setDragging(true)
      }}
      onPointerUp={(event) => {
        setDragging(false)
        onPointerUp?.(event)
      }}
      onPointerCancel={(event) => {
        setDragging(false)
        onPointerCancel?.(event)
      }}
      onLostPointerCapture={(event) => {
        setDragging(false)
        onLostPointerCapture?.(event)
      }}
      className={cn(
        'komponents relative flex items-center touch-none select-none w-full h-6 data-[orientation=vertical]:flex-col data-[orientation=vertical]:w-6 data-[orientation=vertical]:h-48 data-[disabled]:opacity-50',
        className,
      )}
    >
      <UI.Track className="komponents relative grow h-1.5 rounded-full bg-secondary data-[orientation=vertical]:w-1.5">
        <UI.Range className="komponents absolute data-[orientation=horizontal]:h-full rounded-full bg-primary data-[orientation=vertical]:w-full" />
      </UI.Track>
      {(value ?? local).map((current, index) => (
        <UI.Thumb
          key={index}
          aria-label={labels?.[index] ?? props['aria-label']}
          className="komponents relative block rounded-full size-5 bg-card shadow-md border-2 border-solid border-primary focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {showValue && dragging && (
            <span
              aria-hidden
              className="komponents k-slider-value absolute pointer-events-none whitespace-nowrap rounded-md bg-primary text-primary-foreground text-xs font-medium px-2 py-1 shadow-md"
            >
              {formatValue(current)}
            </span>
          )}
        </UI.Thumb>
      ))}
    </UI.Root>
  )
}
