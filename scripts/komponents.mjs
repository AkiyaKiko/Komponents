import postcss from 'postcss'
import {
  readFileSync,
  writeFileSync,
  unlinkSync,
  mkdirSync,
  readdirSync,
  existsSync,
} from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, join } from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = (file) => readFileSync(join(root, file), 'utf8')
const ui = 'packages/ui/src'
const names = readdirSync(join(root, ui, 'components'))
  .filter((id) => existsSync(join(root, ui, 'components', id, id + '.tsx')))
  .sort()
const deps = JSON.parse(read('packages/ui/package.json')).dependencies
const [command, ...args] = process.argv.slice(2)

function palette(file) {
  const text = read('packages/theme/src/' + file + '.css')
  return Object.fromEntries(
    Array.from(text.matchAll(/--komponents-([\w-]+):\s*(#[0-9a-f]+);/gi), ([, key, value]) => [
      'k-' + key,
      value,
    ]),
  )
}
const light = palette('tokens')
const dark = palette('themes')
const theme = Object.fromEntries(
  Object.keys(light).map((key) => ['color-' + key, 'var(--' + key + ')']),
)
const block = (selector, vars) =>
  selector +
  ' {\n' +
  Object.entries(vars)
    .map(([key, value]) => '  --' + key + ': ' + value + ';')
    .join('\n') +
  '\n}\n'
const behavior = read(ui + '/styles/behavior.css').replaceAll('--komponents-', '--k-')
const motionFile = {
  path: 'ui/komponents-motion.ts',
  type: 'registry:ui',
  content: read(ui + '/lib/motion.ts'),
}
// Convert nested CSS and keyframes to the shadcn registry's rule format.
function rules(container) {
  const entries = []
  for (const node of container.nodes) {
    if (node.type === 'decl')
      entries.push([node.prop, node.value + (node.important ? ' !important' : '')])
    if (node.type === 'rule') entries.push([node.selector, rules(node)])
    if (node.type === 'atrule')
      entries.push(['@' + node.name + (node.params ? ' ' + node.params : ''), rules(node)])
  }
  return Object.fromEntries(entries)
}
const css = rules(postcss.parse(behavior))
const styles =
  block(':root, .komponents-light', light) +
  block('.dark, .komponents-dark', dark) +
  block('@theme inline', theme) +
  behavior

// Leave the host's type scale, radius, fonts and spacing intact.
function component(id, ancestors = []) {
  if (ancestors.includes(id))
    throw Error('Circular UI dependency ' + [...ancestors, id].join(' -> '))
  const content = read(ui + '/components/' + id + '/' + id + '.tsx')
    .replace('../../lib/motion.js', './komponents-motion')
    .replace('../../lib/cn.js', '@/lib/utils')
    .replace(/from '\.\.\/([\w-]+)\/\1\.js'/g, "from './$1'")
    .replace(/\bkomponents /g, '')
    .replace(/\b(bg|text|border|outline|ring)-([\w-]+)/g, (token, prefix, color) =>
      Object.hasOwn(light, 'k-' + color) ? prefix + '-k-' + color : token,
    )
  // Include sibling primitives for both standalone registry installs and the local CLI.
  const sources = [{ path: 'ui/' + id + '.tsx', type: 'registry:ui', content }, motionFile]
  for (const [, sibling] of content.matchAll(/from '\.\/([\w-]+)'/g)) {
    if (sibling === 'komponents-motion') continue
    for (const file of component(sibling, [...ancestors, id]).files) {
      if (!sources.some((item) => item.path === file.path)) sources.push(file)
    }
  }
  const dependencies = Object.entries(deps)
    .filter(
      ([name]) =>
        (name === '@tiptap/pm' && id === 'textarea') ||
        sources.some(
          (file) =>
            file.content.includes("'" + name + "'") || file.content.includes("'" + name + '/'),
        ),
    )
    .map(([name, version]) => name + '@' + version)
  return {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: id,
    type: 'registry:ui',
    dependencies,
    css,
    cssVars: { theme, light, dark },
    files: sources,
  }
}

function generate() {
  const folder = join(root, 'apps/playground/public/r')
  mkdirSync(folder, { recursive: true })
  const index = join(folder, 'index.json')
  const previous = existsSync(index) ? JSON.parse(readFileSync(index, 'utf8')) : []
  for (const id of previous) {
    if (!/^[a-z-]+$/.test(id) || names.includes(id)) continue
    const stale = join(folder, id + '.json')
    if (existsSync(stale)) unlinkSync(stale)
  }
  const items = names.map((id) => component(id))
  for (const item of items)
    writeFileSync(join(folder, item.name + '.json'), JSON.stringify(item, null, 2))
  writeFileSync(join(folder, 'index.json'), JSON.stringify(names))
  console.log('Generated ' + items.length + ' registry items.')
}

function add() {
  const flag = args.indexOf('--cwd')
  const cwd = flag < 0 ? process.cwd() : args[flag + 1]
  if (flag >= 0) args.splice(flag, 2)
  if (!cwd || !existsSync(resolve(cwd, 'package.json')))
    throw Error('Select a React project with --cwd <project>')
  const ids = args.includes('--all') ? names : [...new Set(args)]
  if (!ids.length || args.some((id) => id !== '--all' && !names.includes(id)))
    throw Error('Choose components from: ' + names.join(', '))
  const folder = resolve(cwd, 'src/components/ui')
  const files = new Map([
    ['komponents.css', styles],
    ['komponents-motion.ts', motionFile.content],
    ['komponents-cn.ts', read(ui + '/lib/cn.ts')],
  ])
  const packages = new Set(['clsx', 'tailwind-merge'])
  for (const id of ids) {
    const item = component(id)
    item.dependencies.forEach((spec) => packages.add(spec.slice(0, spec.lastIndexOf('@'))))
    for (const file of item.files) {
      if (file === motionFile) continue
      files.set(file.path.slice(3), file.content.replace('@/lib/utils', './komponents-cn'))
    }
  }
  const changes = []
  for (const [name, content] of files) {
    const dest = join(folder, name)
    if (existsSync(dest)) {
      if (readFileSync(dest, 'utf8').replaceAll('\r\n', '\n') !== content.replaceAll('\r\n', '\n'))
        throw Error('Existing file differs, keeping your edits: ' + dest)
    } else changes.push([dest, content])
  }
  mkdirSync(folder, { recursive: true })
  for (const [dest, content] of changes) writeFileSync(dest, content, { flag: 'wx' })
  console.log('Added ' + changes.length + ' files in ' + folder)
  console.log(
    'In your project run: pnpm add ' +
      [...packages].map((name) => name + '@' + deps[name].replace('^', '')).join(' '),
  )
  console.log(
    'After @import "tailwindcss" in src/index.css add: @import "./components/ui/komponents.css";',
  )
}

if (command === 'registry') generate()
else if (command === 'list') console.log(names.join('\n'))
else if (command === 'add') add()
else {
  console.log('pnpm ui list | add <names...> [--all] --cwd <project> | registry')
  process.exitCode = 1
}
