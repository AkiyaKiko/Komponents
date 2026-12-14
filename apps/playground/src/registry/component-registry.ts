import { button } from '../demos/button.demo'
import { badge } from '../demos/badge.demo'
import { card } from '../demos/card.demo'
import { input } from '../demos/input.demo'
import { container, stack, grid } from '../demos/layout.demo'

export const entries = [button, badge, card, input, container, stack, grid]
export const categories = [...new Set(entries.map((entry) => entry.category))]

export function currentEntry() {
  return entries.find((entry) => entry.id === window.location.hash.slice(1)) ?? button
}
