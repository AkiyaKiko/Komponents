import type { MotionProps } from '@komponents/ui'
import type { Entry, Props } from './types'
import { attributes } from '../demos/common'

/** Shared by the live code panel and the static component reference. */
export function usageCode(entry: Entry, values: Props, options: MotionProps = {}) {
  const attrs =
    attributes({ ...options }) + (options.motionVisible === false ? ' motionVisible={false}' : '')
  const raw = entry.code(values)
  return raw.includes('{...options}') && !['button', 'badge', 'input', 'card'].includes(entry.id)
    ? raw.replace(/\s+\{\.\.\.options\}/g, attrs)
    : raw.replace('<' + entry.title, '<' + entry.title + attrs)
}
