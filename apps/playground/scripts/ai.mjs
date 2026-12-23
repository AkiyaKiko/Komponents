import { URL } from 'node:url'
import process from 'node:process'
import { verifyExamples } from './verify-examples.mjs'
import { inspectProps } from './props.mjs'
import { log } from 'node:console'
import { createServer } from 'vite'
import { readFileSync, writeFileSync, mkdirSync, existsSync, unlinkSync } from 'node:fs'
import { resolve } from 'node:path'
import postcss from 'postcss'

const base = 'https://akiyakiko.github.io/Komponents/'
const app = resolve(import.meta.dirname, '..')
const root = resolve(app, '../..')
const read = (path) => readFileSync(resolve(root, path), 'utf8').replaceAll('\r\n', '\n').trim()
const asset = (path) => resolve(app, 'public', path)
const data = (path) => JSON.parse(read(asset(path)))
const write = (path, text) => writeFileSync(asset(path), text.trim() + '\n')
const json = (path, object) => write(path, JSON.stringify(object, null, 2))
const fence = (lang, code) => ['~~~' + lang, code, '~~~'].join('\n')
const link = (title, path) => '[' + title + '](' + base + path + ')'

// Load the real demos, including Vite's raw TSX imports, without a browser or an HTTP listener.
async function demos() {
  const server = await createServer({
    root: app,
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  try {
    const { entries } = await server.ssrLoadModule('/src/registry/component-registry.ts')
    const { usageCode } = await server.ssrLoadModule('/src/registry/usage.ts')
    if (process.argv.includes('--verify')) verifyExamples(entries, usageCode, app)
    return entries.map((entry) => ({ ...entry, example: usageCode(entry, entry.defaults) }))
  } finally {
    await server.close()
  }
}
function variables(file) {
  const result = {}
  postcss.parse(read('packages/theme/src/' + file + '.css')).walkDecls(/^--komponents-/, (decl) => {
    result[decl.prop.slice('--komponents-'.length)] = decl.value
  })
  return result
}
const light = variables('tokens')
const dark = variables('themes')
const foundation = Object.fromEntries(Object.entries(light).filter(([key]) => !(key in dark)))
const registry = data('r/komponents-theme.json').cssVars
const modes = Object.fromEntries(
  Object.keys(dark).map((key) => {
    const token = 'k-' + key
    if (
      !light[key] ||
      (/^#/.test(light[key]) &&
        (registry.light[token] !== light[key] || registry.dark[token] !== dark[key]))
    )
      throw Error('Check theme pair ' + key)
    return [
      key,
      {
        light: light[key],
        dark: dark[key],
        registry: token in registry.light ? '--' + token : null,
      },
    ]
  }),
)
const designs = { studio: {} }
postcss.parse(read('packages/theme/src/styles.css')).walkRules((rule) => {
  const id = rule.selector.match(/data-k-style='([\w-]+)'/)?.[1]
  if (!id) return
  const values = (designs[id] ??= {})
  rule.walkDecls(/^--komponents-/, (decl) => {
    const key = decl.prop.slice('--komponents-'.length)
    const mode = key in modes ? (rule.selector.includes('.dark') ? 'dark' : 'light') : 'foundation'
    ;(values[mode] ??= {})[key] = decl.value
  })
})
const tokens = {
  designs,
  packagePrefix: '--komponents-',
  darkSelectors: ['.dark', '.komponents-dark'],
  foundation,
  modes,
}
const intro = read('README.md').split('## Design foundations\n')[1]?.split('\n## ')[0]?.trim()
if (!intro) throw Error('Missing README design foundations')
for (const file of ['README.md', 'README.zh-CN.md']) {
  const rows = [
    ...read(file).matchAll(/^\|\s*`([\w-]+)`\s*\|\s*`(#[\da-f]+)`\s*\|\s*`(#[\da-f]+)`/gm),
  ]
  if (!rows.length) throw Error('No palette in ' + file)
  for (const [, key, a, b] of rows)
    if (light[key] !== a || dark[key] !== b) throw Error('Update ' + key + ' in ' + file)
}
function primaryRule(selector, theme) {
  const declarations = ['primary', 'primary-foreground', 'primary-hover'].map(
    (key) => '  --k-' + key + ': ' + theme[key] + ';',
  )
  return [selector + ' {', ...declarations, '}'].join('\n')
}
const design = [
  '# Komponents',
  intro,
  '## Theme reference',
  'Keys below use the package prefix --komponents-. A null registry value means the host theme supplies that role. Add overrides after the generated styles. Apply .dark to the document root so portalled content inherits it.',
  fence('css', primaryRule(':root', light) + '\n' + primaryRule('.dark', dark)),
  link('Machine-readable tokens', 'ai/tokens.json'),
  fence('json', JSON.stringify(tokens, null, 2)),
].join('\n\n')
const shared = [
  '# Shared types and registry resources',
  'The shadcn CLI resolves registryDependencies and rewrites registry imports using the aliases in components.json. Use the project’s existing cn utility. Shared resources install once. Component-specific CSS travels in each item’s css field.',
  data('r/registry.json')
    .items.filter((item) => item.type !== 'registry:ui')
    .map((item) => '- ' + link(item.name, 'r/' + item.name + '.json') + ' — ' + item.description)
    .join('\n'),
  '## Motion and layout',
  'Motion and layout options apply only to components whose signatures use them. Omit motion for custom transitions. Button hover and click effects can also be selected separately.',
  fence('ts', read('packages/ui/dist/lib/motion.d.ts')),
].join('\n\n')
const entries = await demos()
const ids = data('r/index.json')
if (
  entries.length !== ids.length ||
  ids.some((id) => entries.filter((item) => item.id === id).length !== 1)
)
  throw Error('Playground and registry IDs differ')
const pages = []
const references = {}
const components = entries.map((entry) => {
  const { id, title, description, category, example } = entry
  const item = data('r/' + id + '.json')
  const api = read('packages/ui/dist/components/' + id + '/' + id + '.d.ts')
  references[id] = inspectProps(entry, api)
  const imports = [...example.matchAll(/@\/components\/ui\/([\w-]+)/g)].map((match) => match[1])
  const required = [...new Set([id, ...imports])]
  if (
    !imports.includes(id) ||
    required.some((key) => !ids.includes(key)) ||
    /\{\.\.\.(?:options|primaryButton|secondaryButton|triggerButton)\}/.test(example)
  )
    throw Error('Invalid example for ' + id)
  const url = (key) => base + 'r/' + key + '.json'
  const path = 'ai/components/' + id + '.md'
  const install = 'pnpm dlx shadcn@latest add ' + required.map(url).join(' ')
  const siblings = item.registryDependencies
    .map((dep) => new URL(dep).pathname.split('/').at(-1).slice(0, -5))
    .filter((key) => ids.includes(key))
  const related = [...new Set([...siblings, ...required.slice(1)])]
  const links = [
    link('Playground', '#' + id),
    link('Registry source', 'r/' + id + '.json'),
    link('Shared types', 'ai/shared.md'),
    ...related.map((key) => link(key, 'ai/components/' + key + '.md')),
  ]
  const extras = example.includes('lucide-react')
    ? 'The example also uses lucide-react. Install it with pnpm add lucide-react if needed.'
    : ''
  const page = [
    '# ' + title + ' · ' + category,
    description,
    links.join(' · '),
    '## Install for this example',
    'React 19, Tailwind CSS v4 and configured shadcn aliases.',
    fence('sh', install),
    extras,
    '## Playground example',
    fence('tsx', example),
    '## API',
    'Reference declarations from the library build. Use the local imports above. Example settings can differ from component defaults.',
    fence('ts', api),
  ]
    .filter(Boolean)
    .join('\n\n')
  pages.push({ path, page })
  return {
    id,
    title,
    category,
    description,
    docs: base + path,
    registry: url(id),
    playground: base + '#' + id,
    related,
    install,
  }
})
const header = [
  '# Komponents',
  '> Editable React 19 and TypeScript components for Tailwind CSS v4. Personal, preset-driven and maintained by the author.',
  'Choose a component below, read its API and use its example install command in a shadcn project. The registry copies editable source. Preserve local edits when updating shared files. Use the component page for types and the registry JSON for implementation details.',
  '## Reference',
  [
    '- ' +
      link('Registry manifest', 'r/registry.json') +
      ' — follow registryDependencies for shared CSS, tokens, motion and sibling source',
    '- ' + link('Component properties and Playground controls', 'ai/props.json'),
    '- ' + link('Component index', 'ai/index.json') + ' — search IDs, categories and descriptions',
    '- ' +
      link('Design foundations', 'ai/design.md') +
      ' — palette, hierarchy, density and overrides',
    '- ' + link('Theme JSON', 'ai/tokens.json') + ' — light and dark values',
    '- ' + link('Shared motion and layout types', 'ai/shared.md'),
    '- ' + link('All guides and declarations', 'llms-full.txt'),
    '- ' + link('Storybook', 'storybook/'),
  ].join('\n'),
].join('\n\n')
const groups = Object.entries(Object.groupBy(components, (c) => c.category)).map(
  ([name, list]) =>
    '## ' +
    name +
    '\n\n' +
    list.map((c) => '- [' + c.title + '](' + c.docs + ') — ' + c.description).join('\n'),
)
mkdirSync(asset('ai/components'), { recursive: true })
if (existsSync(asset('ai/index.json'))) {
  for (const { id } of data('ai/index.json').components) {
    if (!/^[a-z-]+$/.test(id) || ids.includes(id)) continue
    const path = asset('ai/components/' + id + '.md')
    if (existsSync(path)) unlinkSync(path)
  }
}
for (const { path, page } of pages) write(path, page)
write('ai/design.md', design)
write('ai/shared.md', shared)
json('ai/tokens.json', tokens)
json('ai/props.json', references)
json('ai/index.json', {
  schemaVersion: 1,
  base,
  design: base + 'ai/design.md',
  tokens: base + 'ai/tokens.json',
  shared: base + 'ai/shared.md',
  components,
})
write('llms.txt', [header, ...groups].join('\n\n'))
write('llms-full.txt', [header, design, shared, ...pages.map((p) => p.page)].join('\n\n---\n\n'))
log('Generated AI guides for ' + pages.length + ' components.')
