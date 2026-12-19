import { useId, type ComponentPropsWithRef as Props } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

export type ProgressProps = MotionProps &
  Omit<Props<'div'>, 'children'> & {
    value: number
    max?: number
    showValue?: boolean
    formatValue?: (value: number, max: number) => string
    shape?: 'line' | 'circle' | 'semicircle'
    /** Outer radius in CSS pixels, including the stroke. */
    radius?: number
    /** Circular sweep in degrees. Full turns stay full. Overrides ratio. */
    angle?: number
    direction?: 'clockwise' | 'counterclockwise'
    /** Fraction of a full turn for a circular track, from 0.05 to 1. */
    ratio?: number
    effect?: 'none' | 'flow' | 'shimmer' | 'fluid'
    cycleDuration?: number
    thickness?: number
  }

export function Progress({
  value,
  max = 100,
  shape = 'line',
  ratio,
  radius,
  angle,
  direction = 'clockwise',
  thickness = 8,
  effect = 'none',
  cycleDuration = 1600,
  showValue = false,
  formatValue,
  className,
  style,
  ...props
}: ProgressProps) {
  const id = useId().replace(/:/g, '')
  const total = Number.isFinite(max) && max > 0 ? max : 100
  const current = Number.isFinite(value) ? Math.max(0, Math.min(total, value)) : 0
  const pct = (100 * current) / total
  const label = formatValue?.(current, total) ?? Math.round(pct) + '%'
  const circular = shape !== 'line'
  const degrees =
    shape === 'semicircle'
      ? 180
      : (angle ?? (ratio === undefined ? 360 : Math.max(0.05, Math.min(1, ratio)) * 360))
  // Preserve the distinction between an empty sweep and a complete turn.
  const remainder = Number.isFinite(degrees) ? degrees % 360 : 0
  const sweep = !Number.isFinite(degrees)
    ? 360
    : degrees === 0
      ? 0
      : remainder < 0
        ? remainder + 360
        : remainder || 360
  const weight = Math.min(24, Math.max(2, thickness))
  const r = 50 - weight / 2
  const a = (sweep * Math.PI) / 360
  const clockwise = direction === 'clockwise'
  const x = r * Math.sin(a) * (clockwise ? 1 : -1)
  const y = 50 - r * Math.cos(a)
  const flag = clockwise ? 1 : 0
  const path =
    sweep === 0
      ? 'M50 0'
      : sweep === 360
        ? `M50 ${weight / 2} a${r} ${r} 0 1 ${flag} 0 ${2 * r} a${r} ${r} 0 1 ${flag} 0 ${-2 * r}`
        : `M${50 - x} ${y} A${r} ${r} 0 ${sweep > 180 ? 1 : 0} ${flag} ${50 + x} ${y}`
  const height = y + weight / 2
  const size = circular
    ? {
        aspectRatio: '100 / ' + height,
        ...(radius !== undefined && Number.isFinite(radius)
          ? { width: Math.max(1, radius) * 2, maxWidth: '100%' }
          : {}),
      }
    : { height: weight }
  const activeEffect = props.motion === false ? 'none' : effect
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={current}
      aria-valuetext={label}
      {...motionProps({
        ...props,
        style: { ...size, ...style, ...{ '--k-cycle': Math.max(100, cycleDuration) + 'ms' } },
      })}
      className={cn('komponents relative text-primary', circular ? 'w-32' : 'w-full', className)}
    >
      {showValue && (
        <span
          aria-hidden
          className="komponents k-slider-value absolute whitespace-nowrap rounded-md bg-foreground text-background text-sm font-medium px-2 py-1 shadow-md"
          style={{ left: circular ? '50%' : 'clamp(22px,' + pct + '%,calc(100% - 22px))' }}
        >
          {label}
        </span>
      )}
      {circular ? (
        <svg
          aria-hidden
          className="komponents block w-full"
          data-angle={sweep}
          data-direction={direction}
          viewBox={'0 0 100 ' + height}
          fill="none"
          strokeWidth={weight}
          strokeLinecap="round"
        >
          <path
            d={path}
            opacity={sweep ? 1 : 0}
            stroke="currentColor"
            className="komponents text-secondary"
          />
          <defs>
            <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
              <path
                d={path}
                pathLength={100}
                stroke="white"
                data-k-arc=""
                strokeDasharray={pct + ' 100'}
                opacity={pct && sweep ? 1 : 0}
              />
            </mask>
          </defs>
          <g mask={'url(#' + id + ')'}>
            <rect width="100" height="100" fill="currentColor" />
            {activeEffect === 'fluid' ? (
              <g data-k-tide="">
                {[0, 20, 40, 60, 80, 100].map((y) => (
                  <path
                    key={y}
                    transform={'translate(0 ' + y + ')'}
                    d="M-50 0 Q-37.5 -10 -25 0 T0 0 T25 0 T50 0 T75 0 T100 0 v9 Q87.5 19 75 9 T50 9 T25 9 T0 9 T-25 9 T-50 9 Z"
                    fill="white"
                    opacity=".32"
                  />
                ))}
              </g>
            ) : (
              activeEffect !== 'none' && (
                <path
                  d={path}
                  data-k-orbit={activeEffect}
                  pathLength={100}
                  stroke="white"
                  strokeLinecap="butt"
                  strokeDasharray={activeEffect === 'shimmer' ? '12 88' : '2 4'}
                />
              )
            )}
          </g>
        </svg>
      ) : (
        <div className="komponents relative rounded-full h-full bg-secondary overflow-hidden">
          <div
            data-k-fill=""
            data-k-bar={activeEffect}
            style={{ width: pct + '%' }}
            className="komponents relative overflow-hidden rounded-full h-full bg-primary"
          >
            {activeEffect === 'fluid' && (
              <svg
                aria-hidden
                width="200%"
                height="100%"
                viewBox="0 0 200 20"
                preserveAspectRatio="none"
                fill="white"
              >
                <path d="M0 10 Q12.5 -3 25 10 T50 10 T75 10 T100 10 T125 10 T150 10 T175 10 T200 10 V20 H0Z" />
              </svg>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
