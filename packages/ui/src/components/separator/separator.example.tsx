import { Separator, SeparatorGroup } from './separator'
import type { MotionProps } from '../../lib/motion'
export function SeparatorExample({
  orientation = 'horizontal',
  label = '',
  spacing = 16,
  ...options
}: MotionProps & {
  orientation?: 'horizontal' | 'vertical'
  label?: string
  spacing?: number
} = {}) {
  return (
    <SeparatorGroup
      {...options}
      style={{
        width: 220,
        display: 'flex',
        gap: spacing,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: orientation === 'vertical' ? 'row' : 'column',
      }}
    >
      Profile
      <Separator
        label={label}
        orientation={orientation === 'vertical' ? 'vertical' : 'horizontal'}
        style={orientation === 'vertical' ? { height: label ? 100 : 28 } : undefined}
      />
      Account
    </SeparatorGroup>
  )
}
