import { NativeSelect } from './native-select'
import type { MotionProps } from '../../lib/motion'
export function NativeSelectExample(options: MotionProps = {}) {
  return (
    <NativeSelect {...options} aria-label="Language">
      <option>English</option>
      <option>中文</option>
      <option>日本語</option>
    </NativeSelect>
  )
}
