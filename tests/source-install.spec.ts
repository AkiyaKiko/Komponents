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
