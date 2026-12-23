import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { deps, names, read, ui } from './registry/workspace.mjs'
import { createRegistry } from '../registry/default/items.mjs'
import { animations, localStyles, sourceCSS } from '../registry/default/shared.mjs'
import { build, prepare } from './registry/build.mjs'

const [command, ...args] = process.argv.slice(2)
function option(flag) {
  const index = args.indexOf(flag)
  if (index < 0) return
  const value = args[index + 1]
  if (!value || value.startsWith('--')) throw Error('Missing value for ' + flag)
  args.splice(index, 2)
  return value
}

function add() {
  const cwd = option('--cwd') ?? process.cwd()
  const { resolveItems } = createRegistry()
  if (!cwd || !existsSync(resolve(cwd, 'package.json')))
    throw Error('Select a React project with --cwd <project>')
  const ids = args.includes('--all') ? names : [...new Set(args)]
  if (!ids.length || args.some((id) => id !== '--all' && !names.includes(id)))
    throw Error('Choose components from: ' + names.join(', '))
  const folder = resolve(cwd, 'src/components/ui')
  const files = new Map([
    ['komponents.css', localStyles],
    ['komponents-cn.ts', read(ui + '/lib/cn.ts')],
  ])
  const packages = new Set(['clsx', 'tailwind-merge'])
  for (const item of resolveItems(ids)) {
    if (item.name === 'komponents-animations') {
      files.set('komponents-animations.css', animations)
      files.set('komponents.css', '@import "./komponents-animations.css";\n' + localStyles)
    }
    for (const spec of item.dependencies ?? []) packages.add(spec.slice(0, spec.lastIndexOf('@')))
    for (const file of item.files ?? []) {
      files.set(
        file.path.split('/').at(-1),
        file.content
          .replaceAll('@/lib/utils', './komponents-cn')
          .replace(/@\/registry\/default\/[\w-]+\/(?:ui|lib)\//g, './'),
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
    if (!name.endsWith('.css') || name === 'komponents-animations.css') continue
    console.log(
      'After @import "tailwindcss" in src/index.css add: @import "./components/ui/' + name + '";',
    )
  }
}

if (command === 'registry') {
  const base = option('--base')
  const outDir = option('--out-dir')
  build(createRegistry(base).items, outDir && resolve(outDir), Boolean(base))
} else if (command === 'prepare') prepare(createRegistry().items)
else if (command === 'list') console.log(names.join('\n'))
else if (command === 'add') add()
else {
  console.log(
    'pnpm ui list | add <names...> [--all] --cwd <project> | prepare | registry [--base <url>] [--out-dir <dir>]',
  )
  process.exitCode = 1
}
