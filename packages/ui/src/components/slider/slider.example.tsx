import { Slider } from './slider'
import type { SliderProps } from './slider'
export function SliderExample(options: SliderProps = {}) {
  return <Slider {...options} aria-label="Volume" style={{ width: 'min(280px, 100%)' }} />
}
