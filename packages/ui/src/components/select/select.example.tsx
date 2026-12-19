import { Select } from './select'
import type { SelectProps } from './select'
export function SelectExample(options: SelectProps = {}) {
  return (
    <Select {...options} aria-label="Language">
      <option>English</option>
      <option>中文</option>
      <option>日本語</option>
    </Select>
  )
}
