import { execFileSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { manifest, names, root } from './workspace.mjs'

const json = (data) => JSON.stringify(data, null, 2) + '\n'
function write(path, text) {
  if (existsSync(path) && readFileSync(path, 'utf8') === text) return
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
}

// Materialize shadcn's input tree. Each file path is relative to its declaring registry.json.
export function prepare(items, cwd = root) {
  const folder = join(cwd, 'registry/default')
  const $schema = manifest.$schema
  if (cwd !== root) write(join(cwd, 'registry.json'), json(manifest))
  for (const { files, ...item } of items) {
    const dir = join(folder, item.name)
    const sources = files?.map(({ content, ...file }) => {
      write(join(dir, file.path), content)
      return file
    })
    write(join(dir, 'registry.json'), json({ $schema, items: [{ ...item, files: sources }] }))
  }
  write(
    join(folder, 'registry.json'),
    json({ $schema, include: names.map((id) => id + '/registry.json') }),
  )
}

export function build(items, outDir, customBase) {
  const temp = mkdtempSync(join(tmpdir(), 'komponents-'))
  try {
    // A self-hosted build must never leave its URLs in the default input tree.
    const cwd = customBase ? temp : root
    const output = join(temp, 'r')
    prepare(items, cwd)
    execFileSync(
      process.execPath,
      [fileURLToPath(import.meta.resolve('shadcn')), 'build', 'registry.json', '--output', output],
      { cwd, stdio: 'inherit' },
    )
    const built = JSON.parse(readFileSync(join(output, 'registry.json'), 'utf8'))
    const ids = new Set(built.items.map((item) => item.name))
    if (built.include || ids.size !== items.length || items.some((item) => !ids.has(item.name)))
      throw Error('The built registry does not match the workspace. Check registry.json includes.')
    const folder = outDir ?? join(root, 'apps/playground/public/r')
    const catalog = join(folder, 'registry.json')
    const previous =
      !outDir && existsSync(catalog) ? JSON.parse(readFileSync(catalog, 'utf8')).items : []
    for (const id of [...ids, 'registry']) {
      const file = id + '.json'
      write(join(folder, file), readFileSync(join(output, file), 'utf8'))
    }
    // Playground and AI discovery list UI components only.
    write(join(folder, 'index.json'), json(names))
    for (const { name } of previous) {
      if (!/^[a-z-]+$/.test(name) || ids.has(name)) continue
      const stale = join(folder, name + '.json')
      if (existsSync(stale)) unlinkSync(stale)
    }
    console.log(
      'Generated ' +
        names.length +
        ' components and ' +
        (items.length - names.length) +
        ' shared items.',
    )
  } finally {
    rmSync(temp, { recursive: true, force: true })
  }
}
