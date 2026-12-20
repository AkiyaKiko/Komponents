import { Separator, SeparatorGroup } from './separator'
import type { MotionProps } from '../../lib/motion'
export function SeparatorExample({
  orientation = 'horizontal',
  spacing = 16,
  ...options
}: MotionProps & { orientation?: 'horizontal' | 'vertical'; spacing?: number } = {}) {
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
        orientation={orientation === 'vertical' ? 'vertical' : 'horizontal'}
        style={orientation === 'vertical' ? { height: 28 } : undefined}
      />
      Account
    </SeparatorGroup>
  )
}
