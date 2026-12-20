import { Input, type InputProps } from '../input/input.js'
import { useId } from 'react'
import { motionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
export type FieldProps = InputProps & { label: string; hint?: string; error?: string }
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
      className="komponents grid gap-2 w-full min-w-0"
    >
      <label className="komponents font-medium text-sm" htmlFor={key}>
        {label}
      </label>
      <Input
        {...props}
        id={key}
        className={className}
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
