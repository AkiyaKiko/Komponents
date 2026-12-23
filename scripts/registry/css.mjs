import postcss from 'postcss'

// Preserve nested selectors, at-rules, keyframes and !important when serializing registry CSS.
function rules(container) {
  const result = {}
  for (const node of container.nodes) {
    if (node.type === 'comment') continue
    if (node.type === 'decl') {
      result[node.prop] = node.value + (node.important ? ' !important' : '')
      continue
    }
    const key =
      node.type === 'rule'
        ? node.selector
        : '@' + node.name + (node.params ? ' ' + node.params : '')
    result[key] = { ...result[key], ...rules(node) }
  }
  return result
}
export const css = (text) => rules(postcss.parse(text))
