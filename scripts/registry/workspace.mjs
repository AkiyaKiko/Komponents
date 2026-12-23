import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

export const root = fileURLToPath(new URL('../../', import.meta.url))
export const read = (file) => readFileSync(join(root, file), 'utf8').replaceAll('\r\n', '\n')
export const ui = 'packages/ui/src'
export const manifest = JSON.parse(read('registry.json'))
export const names = readdirSync(join(root, ui, 'components'))
  .filter((id) => existsSync(join(root, ui, 'components', id, id + '.tsx')))
  .sort()
export const deps = JSON.parse(read('packages/ui/package.json')).dependencies
for (const [name, version] of Object.entries(deps)) {
  if (version === 'catalog:')
    deps[name] = JSON.parse(read('packages/ui/node_modules/' + name + '/package.json')).version
}
