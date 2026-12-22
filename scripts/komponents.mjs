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
for (const [name, version] of Object.entries(deps)) {
  if (version === 'catalog:')
    deps[name] = JSON.parse(read('packages/ui/node_modules/' + name + '/package.json')).version
}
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
const schema = 'https://ui.shadcn.com/schema/registry-item.json'
const home = 'https://akiyakiko.github.io/Komponents/'
const base = new URL(args.includes('--base') ? args[args.indexOf('--base') + 1] : 'r/', home)
const address = (id) => new URL(id + '.json', base).href
const sourceCSS = (path) => read(path).replaceAll('--komponents-', '--k-')
const behavior = sourceCSS(ui + '/styles/behavior.css')
const animations = sourceCSS(ui + '/styles/motion.css')

// In source installs only opt-in designs change the host's scale, and only on our elements.
const presets =
  sourceCSS('packages/theme/src/styles.css') +
  ['rounded-sm', 'rounded-md', 'rounded-lg', 'shadow-sm', 'shadow-md', 'font-sans']
    .map((utility) => {
      const [role, size] = utility.split('-')
      const [prop, token] =
        role === 'rounded'
          ? ['border-radius', 'radius-' + size]
          : role === 'shadow'
            ? ['box-shadow', utility]
            : ['font-family', 'font']
      return (
        ":is([data-k-style='grid'], [data-k-style='bloom']) .k-ui." +
        utility +
        ' { ' +
        prop +
        ': var(--k-' +
        token +
        '); }'
      )
    })
    .join('\n') +
  '\n'
const styles =
  block(':root, .komponents-light', light) +
  block('.dark, .komponents-dark', dark) +
  block('@theme inline', theme) +
  presets +
  behavior +
  animations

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
const css = (text) => rules(postcss.parse(text))
const shared = [
  {
    name: 'komponents-theme',
    title: 'Komponents color tokens',
    type: 'registry:theme',
    cssVars: { theme, light, dark },
  },
  {
    name: 'komponents-styles',
    title: 'Komponents shared CSS and design presets',
    type: 'registry:style',
    extends: 'none',
    registryDependencies: [address('komponents-theme')],
    css: css(presets + behavior),
  },
  {
    name: 'komponents-motion',
    title: 'Komponents motion and layout helpers',
    type: 'registry:lib',
    registryDependencies: [address('komponents-styles')],
    files: [
      {
        path: 'lib/komponents-motion.ts',
        type: 'registry:lib',
        content: read(ui + '/lib/motion.ts'),
      },
    ],
    css: css(animations),
  },
]

function component(id) {
  const siblings = new Set()
  const content = read(ui + '/components/' + id + '/' + id + '.tsx')
    .replaceAll('../../lib/motion.js', '@/lib/komponents-motion')
    .replaceAll('../../lib/cn.js', '@/lib/utils')
    .replace(/from '\.\.\/([\w-]+)\/\1\.js'/g, (_, sibling) => {
      siblings.add(sibling)
      return "from './" + sibling + "'"
    })
    .replace(/\bkomponents /g, 'k-ui ')
    .replace(/\b(bg|text|border|outline|ring)-([\w-]+)/g, (token, prefix, color) =>
      Object.hasOwn(light, 'k-' + color) ? prefix + '-k-' + color : token,
    )
  const dependencies = Object.entries(deps)
    .filter(
      ([name]) =>
        (name === '@tiptap/pm' && id === 'textarea') ||
        content.includes("'" + name + "'") ||
        content.includes("'" + name + '/'),
    )
    .map(([name, version]) => name + '@' + version)
  const custom = ui + '/components/' + id + '/' + id + '.css'
  return {
    name: id,
    type: 'registry:ui',
    title: id
      .split('-')
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(' '),
    dependencies,
    registryDependencies: ['komponents-motion', ...siblings].map(address),
    files: [{ path: 'ui/' + id + '.tsx', type: 'registry:ui', content }],
    ...(existsSync(join(root, custom)) && { css: css(sourceCSS(custom)) }),
  }
}

const items = [...shared, ...names.map(component)]
const byUrl = new Map(items.map((item) => [address(item.name), item]))
function resolveItems(ids) {
  const result = new Set()
  const visit = (url, chain = []) => {
    const item = byUrl.get(url)
    if (!item) throw Error('Missing registry dependency ' + url)
    if (chain.includes(item.name))
      throw Error('Circular UI dependency ' + [...chain, item.name].join(' -> '))
    if (result.has(item)) return
    for (const dep of item.registryDependencies ?? []) visit(dep, [...chain, item.name])
    result.add(item)
  }
  for (const id of ids) visit(address(id))
  return result
}

function generate() {
  resolveItems(names)
  const folder = args.includes('--out-dir')
    ? resolve(args[args.indexOf('--out-dir') + 1])
    : join(root, 'apps/playground/public/r')
  mkdirSync(folder, { recursive: true })
  const index = join(folder, 'index.json')
  const previous =
    !args.includes('--out-dir') && existsSync(index) ? JSON.parse(readFileSync(index, 'utf8')) : []
  for (const id of previous) {
    if (!/^[a-z-]+$/.test(id) || names.includes(id)) continue
    const stale = join(folder, id + '.json')
    if (existsSync(stale)) unlinkSync(stale)
  }
  for (const item of items)
    writeFileSync(
      join(folder, item.name + '.json'),
      JSON.stringify({ $schema: schema, ...item }, null, 2),
    )
  const manifest = {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'komponents',
    homepage: home,
    items: items.map(({ css, cssVars, files, ...item }) => ({
      ...item,
      files: files?.map(({ path, type }) => ({ path, type })),
    })),
  }
  writeFileSync(join(folder, 'registry.json'), JSON.stringify(manifest, null, 2))
  writeFileSync(index, JSON.stringify(names))
  console.log('Generated ' + names.length + ' components and ' + shared.length + ' shared items.')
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
    ['komponents-cn.ts', read(ui + '/lib/cn.ts')],
  ])
  const packages = new Set(['clsx', 'tailwind-merge'])
  for (const item of resolveItems(ids)) {
    for (const spec of item.dependencies ?? []) packages.add(spec.slice(0, spec.lastIndexOf('@')))
    for (const file of item.files ?? []) {
      files.set(
        file.path.split('/').at(-1),
        file.content
          .replaceAll('@/lib/utils', './komponents-cn')
          .replaceAll('@/lib/komponents-motion', './komponents-motion'),
      )
    }
    if (item.type === 'registry:ui' && item.css)
      files.set(
        item.name + '.css',
        sourceCSS(ui + '/components/' + item.name + '/' + item.name + '.css'),
      )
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
  for (const name of files.keys()) {
    if (!name.endsWith('.css')) continue
    console.log(
      'After @import "tailwindcss" in src/index.css add: @import "./components/ui/' + name + '";',
    )
  }
}

if (command === 'registry') generate()
else if (command === 'list') console.log(names.join('\n'))
else if (command === 'add') add()
else {
  console.log('pnpm ui list | add <names...> [--all] --cwd <project> | registry')
  process.exitCode = 1
}
