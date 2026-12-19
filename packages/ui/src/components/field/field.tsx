import type { ComponentPropsWithRef as Props } from 'react'
import { useId } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type FieldProps = MotionProps &
  Props<'input'> & { label: string; hint?: string; error?: string }
export function Field({
  label,
  hint,
  error,
  id,
  className,
  motion,
  exitMotion,
  motionDuration,
  motionVisible,
  ...props
}: FieldProps) {
  const autoId = useId()
  const key = id ?? autoId
  return (
    <div
      {...motionProps({ motion, exitMotion, motionDuration, motionVisible })}
      className="komponents grid gap-2"
    >
      <label className="komponents font-medium text-sm" htmlFor={key}>
        {label}
      </label>
      <input
        {...props}
        id={key}
        className={cn(
          'komponents box-border bg-card rounded-md border border-solid border-field-border px-3 text-base text-foreground font-sans aria-invalid:border-destructive focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed h-11',
          className,
        )}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={
          [props['aria-describedby'], (hint || error) && key + '-help'].filter(Boolean).join(' ') ||
          undefined
        }
      />
      {(error || hint) && (
        <span
          id={key + '-help'}
          role={error ? 'alert' : undefined}
          className={cn('komponents text-sm', error ? 'text-danger' : 'text-muted-foreground')}
        >
          {error || hint}
        </span>
      )}
    </div>
  )
}
