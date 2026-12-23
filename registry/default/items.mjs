import ts from 'typescript'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { css } from '../../scripts/registry/css.mjs'
import { deps, manifest, names, read, root, ui } from '../../scripts/registry/workspace.mjs'
import { light, sharedItems, sourceCSS } from './shared.mjs'

const descriptions = JSON.parse(read('registry/default/descriptions.json'))
const motion = '@/registry/default/komponents-motion/lib/komponents-motion'

function component(id, address) {
  const source = ui + '/components/' + id + '/' + id
  const links = new Set(['komponents-styles'])
  const imports = new Set()
  const code = read(source + '.tsx')
  // The package uses relative ESM imports. shadcn maps registry imports to the host's aliases.
  const modules = ts.preProcessFile(code, true, true).importedFiles
  let offset = 0
  let output = ''
  for (const { fileName, pos } of modules) {
    let path = fileName
    if (path === '../../lib/cn.js') path = '@/lib/utils'
    else if (path === '../../lib/motion.js') {
      links.add('komponents-motion')
      path = motion
    } else if (path.startsWith('.')) {
      const sibling = /^\.\.\/([\w-]+)\/\1\.js$/.exec(path)?.[1]
      if (!sibling) throw Error('Unsupported import in ' + id + ': ' + path)
      links.add(sibling)
      path = '@/registry/default/' + sibling + '/ui/' + sibling
    } else {
      const name = path
        .split('/')
        .slice(0, path.startsWith('@') ? 2 : 1)
        .join('/')
      if (!['react', 'react-dom'].includes(name)) imports.add(name)
    }
    output += code.slice(offset, pos + 1) + path
    offset = pos + 1 + fileName.length
  }
  // shadcn 4.24.1 alternates stripping bare client directives in non-RSC batches.
  // A terminated directive keeps shared files identical across different install orders.
  const content = (output + code.slice(offset))
    .replace(/^'use client'(?=\n)/, "'use client';")
    .replace(/\bkomponents /g, 'k-ui ')
    .replace(/\b(bg|text|border|outline|ring)-([\w-]+)/g, (token, prefix, color) =>
      Object.hasOwn(light, 'k-' + color) ? prefix + '-k-' + color : token,
    )
  if (imports.has('@tiptap/core')) imports.add('@tiptap/pm')
  const dependencies = [...imports].sort().map((name) => {
    if (!deps[name]) throw Error('Undeclared npm dependency in ' + id + ': ' + name)
    return name + '@' + deps[name]
  })
  if (!descriptions[id]) throw Error('Missing registry description for ' + id)
  return {
    name: id,
    type: 'registry:ui',
    title: id
      .split('-')
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(''),
    description: descriptions[id],
    dependencies,
    registryDependencies: [...links].map(address),
    files: [
      { path: 'ui/' + id + '.tsx', target: '@ui/' + id + '.tsx', type: 'registry:ui', content },
    ],
    ...(existsSync(join(root, source + '.css')) && { css: css(sourceCSS(source + '.css')) }),
  }
}

export function createRegistry(base = 'r/') {
  const url = new URL(base.replace(/\/?$/, '/'), manifest.homepage)
  if (!['https:', 'http:'].includes(url.protocol) || url.search || url.hash)
    throw Error('Use an HTTP(S) registry directory for --base')
  const address = (id) => new URL(id + '.json', url).href
  const items = [...sharedItems(address), ...names.map((id) => component(id, address))]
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

  resolveItems(items.map((item) => item.name))
  return { items, resolveItems }
}
