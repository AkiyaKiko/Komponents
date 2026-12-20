import { Slider } from './slider'
import type { SliderProps } from './slider'
export function SliderExample({
  orientation = 'horizontal',
  suffix = '',
  ...options
}: SliderProps & { suffix?: string } = {}) {
  return (
    <Slider
      {...options}
      orientation={orientation === 'vertical' ? 'vertical' : 'horizontal'}
      aria-label="Volume"
      formatValue={(value) => value + suffix}
      style={{ width: orientation === 'vertical' ? undefined : 'min(280px, 100%)' }}
    />
  )
}
