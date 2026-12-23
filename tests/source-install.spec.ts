import { test, expect } from '@playwright/test'
import { spawnSync } from 'node:child_process'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

test('source install is selective, repeatable and preserves local edits', async () => {
  const testInfo = test.info()
  const target = testInfo.outputDir
  writeFileSync(testInfo.outputPath('package.json'), '{}')
  const add = (...names: string[]) =>
    spawnSync(process.execPath, ['scripts/komponents.mjs', 'add', ...names, '--cwd', target], {
      encoding: 'utf8',
    })
  const file = (name: string) => join(target, 'src/components/ui', name)
  const result = add('button')
  expect(result.status).toBe(0)
  expect(result.stdout).not.toContain('radix-ui')
  expect(readFileSync(file('button.tsx'), 'utf8')).toContain("from './komponents-cn'")
  expect(readFileSync(file('komponents.css'), 'utf8')).toContain('@theme inline')
  expect(readFileSync(file('komponents-motion.ts'), 'utf8')).toContain('motionPresets')
  expect(readFileSync(file('komponents.css'), 'utf8')).toContain('var(--k-scroll-thumb)')
  expect(add('button').stdout).toContain('Added 0 files')
  writeFileSync(file('button.tsx'), '// edited')
  expect(add('dialog', 'button').status).not.toBe(0)
  expect(existsSync(file('dialog.tsx'))).toBeFalsy()
  expect(readFileSync(file('button.tsx'), 'utf8')).toBe('// edited')
  expect(add('../invalid').status).not.toBe(0)
})

test('field includes its input and editor packages stay scoped to textarea', async () => {
  const target = test.info().outputDir
  writeFileSync(test.info().outputPath('package.json'), '{}')
  const add = (id: string) =>
    spawnSync(process.execPath, ['scripts/komponents.mjs', 'add', id, '--cwd', target], {
      encoding: 'utf8',
    })
  const field = add('field')
  expect(field.status).toBe(0)
  expect(field.stdout).not.toContain('tiptap')
  expect(existsSync(join(target, 'src/components/ui/input.tsx'))).toBe(true)
  const dialog = add('dialog')
  expect(dialog.status).toBe(0)
  expect(dialog.stdout).toContain('class-variance-authority')
  expect(existsSync(join(target, 'src/components/ui/button.tsx'))).toBe(true)
  const editor = add('textarea')
  expect(editor.status).toBe(0)
  for (const pkg of ['core', 'pm', 'starter-kit'])
    expect(editor.stdout).toContain('@tiptap/' + pkg + '@')
})

test('hyphenated sibling imports are portable and scoped', () => {
  const dir = test.info().outputDir
  writeFileSync(test.info().outputPath('package.json'), '{}')
  const install = spawnSync(
    process.execPath,
    ['scripts/komponents.mjs', 'add', 'avatar', 'file-picker', '--cwd', dir],
    { encoding: 'utf8' },
  )
  expect(install.status).toBe(0)
  const file = (name: string) => join(dir, 'src/components/ui', name + '.tsx')
  expect(readFileSync(file('avatar'), 'utf8')).toContain("from './status-dot'")
  expect(existsSync(file('status-dot'))).toBe(true)
  expect(existsSync(file('button'))).toBe(true)
  expect(existsSync(file('input'))).toBe(false)
  expect(install.stdout).not.toContain('tiptap')
})

test('components install scoped styles while sharing one motion helper', () => {
  const target = test.info().outputDir
  writeFileSync(test.info().outputPath('package.json'), '{}')
  const add = (...ids: string[]) =>
    spawnSync(process.execPath, ['scripts/komponents.mjs', 'add', ...ids, '--cwd', target], {
      encoding: 'utf8',
    })
  const file = (name: string) => join(target, 'src/components/ui', name)
  const first = add('dialog')
  expect(first.status).toBe(0)
  expect(first.stdout).not.toContain('lucide-react')
  const shared = readFileSync(file('komponents.css'), 'utf8')
  expect(shared).not.toMatch(/\.k-rich|\.k-table-scroll|\.k-video\b/)
  expect(shared).toContain("data-k-style='bloom'")
  expect(shared).toContain('@import "./komponents-animations.css"')
  expect(shared).not.toContain('@keyframes k-enter')
  expect(readFileSync(file('komponents-animations.css'), 'utf8')).toContain('@keyframes k-enter')
  expect(existsSync(file('select.css'))).toBe(false)
  expect(add('select').status).toBe(0)
  expect(readFileSync(file('select.css'), 'utf8')).toContain('@starting-style')
  const next = add('video-player', 'table')
  expect(next.status).toBe(0)
  expect(next.stdout).toContain('lucide-react@')
  expect(next.stdout).toContain('video-player.css')
  expect(readFileSync(file('video-player.css'), 'utf8')).toContain('@container k-video')
  expect(readFileSync(file('table.css'), 'utf8')).toContain('.k-table-scroll')
  expect(readFileSync(file('komponents.css'), 'utf8')).toBe(shared)
  expect(readFileSync(file('video-player.tsx'), 'utf8')).toContain("from './komponents-motion'")
  expect(add('video-player', 'table').stdout).toContain('Added 0 files')
})

test('a self-hosted build rewrites every shared and sibling URL without changing the default registry', () => {
  const folder = test.info().outputPath('r')
  const base = 'https://example.org/components/r'
  const original = readFileSync('registry/default/dialog/registry.json', 'utf8')
  const result = spawnSync(
    process.execPath,
    ['scripts/komponents.mjs', 'registry', '--base', base, '--out-dir', folder],
    { encoding: 'utf8' },
  )
  expect(result.status, result.stderr).toBe(0)
  expect(readFileSync('registry/default/dialog/registry.json', 'utf8')).toBe(original)
  const json = (id: string) => JSON.parse(readFileSync(join(folder, id + '.json'), 'utf8'))
  const index: string[] = json('index')
  expect(index).toContain('dialog')
  expect(index).not.toContain('komponents-motion')
  expect(json('dialog').registryDependencies).toContain(base + '/button.json')
  for (const item of json('registry').items) {
    const built = json(item.name)
    expect(built.registryDependencies).toEqual(item.registryDependencies)
    for (const url of item.registryDependencies ?? []) {
      expect(url.startsWith(base + '/')).toBe(true)
      expect(existsSync(join(folder, url.slice(base.length + 1)))).toBe(true)
    }
    for (const file of built.files ?? []) {
      expect(file.content).toBe(readFileSync(file.path, 'utf8').replaceAll('\r\n', '\n'))
    }
  }
})
