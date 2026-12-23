import { test, expect } from '@playwright/test'
import { registryItemSchema, registrySchema } from 'shadcn/schema'

test('each registry item has editable React source and a working example', async ({
  page,
  request,
}) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  const names: string[] = await (await request.get('/r/index.json')).json()
  expect(names.length).toBeGreaterThanOrEqual(46)
  expect(names).not.toContain('native-select')
  await expect(page.getByRole('navigation', { name: 'Components' }).getByRole('link')).toHaveCount(
    names.length,
  )
  for (const id of names) {
    const item = await (await request.get('/r/' + id + '.json')).json()
    expect(item.type).toBe('registry:ui')
    expect(item.files).toHaveLength(1)
    expect(registryItemSchema.safeParse(item).success).toBe(true)
    expect(item.files[0].path).toBe('registry/default/' + id + '/ui/' + id + '.tsx')
    expect(item.files[0].target).toBe('@ui/' + id + '.tsx')
    expect(item.description).toBeTruthy()
    expect(item.registryDependencies).toContain(
      'https://akiyakiko.github.io/Komponents/r/komponents-styles.json',
    )
    expect(item.cssVars).toBeUndefined()
    expect(item.css?.['@media (prefers-reduced-motion: no-preference)']).toBeUndefined()
    expect(item.registryDependencies).toContain(
      'https://akiyakiko.github.io/Komponents/r/komponents-motion.json',
    )
    for (const [, sibling] of item.files[0].content.matchAll(
      /from '@\/registry\/default\/([\w-]+)\/ui\/\1'/g,
    )) {
      expect(names).toContain(sibling)
      expect(item.registryDependencies).toContain(
        'https://akiyakiko.github.io/Komponents/r/' + sibling + '.json',
      )
    }
    expect(item.files[0].content).not.toMatch(/@komponents|\.\.\/\.\.\/lib|komponents /)
    expect(item.files[0].content).toContain('@/lib/utils')
    expect(item.files[0].content).toContain(
      '@/registry/default/komponents-motion/lib/komponents-motion',
    )
    await page.goto('/#' + id)
    await expect(page.getByRole('region', { name: 'Usage' })).toContainText('@/components/ui/' + id)
    await expect(page.getByRole('region', { name: 'Usage' })).not.toContainText('../../lib/motion')
    await expect(
      page.getByRole('region', { name: 'Properties' }).locator('.fields label').first(),
    ).toBeVisible()
    await expect(page.getByTestId('preview').locator('.sample > *').first()).toBeAttached()
  }
  expect(errors).toEqual([])
})

test('install dialog shows a copyable local command and source', async ({ page }) => {
  await page.goto('/#dialog')
  await page.getByRole('button', { name: 'Install' }).click()
  const modal = page.getByRole('dialog', { name: 'Dialog source' })
  await expect(modal).toContainText('/r/dialog.json')
  await expect(modal).toContainText('export function DialogContent')
  await expect(modal.getByRole('region', { name: 'dialog.tsx' })).toContainText(
    '@/components/ui/button',
  )
  await expect(modal).not.toContainText('@/registry/')
  for (const name of [
    'komponents-theme.json',
    'komponents-styles.json',
    'komponents-animations.json',
    'komponents-motion.ts',
  ]) {
    await expect(modal.getByRole('region', { name, exact: true })).toHaveCount(1)
  }
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Expand preview' }).click()
  await page.getByRole('button', { name: 'Open dialog' }).click()
  await expect(page.getByRole('dialog', { name: 'Project details' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Open dialog' })).toBeFocused()
  await expect(page.getByRole('button', { name: 'Exit full screen' })).toBeVisible()
})

test('form controls, tabs and select support keyboard interaction', async ({ page }) => {
  await page.goto('/#switch')
  const toggle = page.getByTestId('preview').getByRole('switch')
  await toggle.press('Space')
  await expect(toggle).not.toBeChecked()
  await page.goto('/#tabs')
  await page.getByRole('tab', { name: 'Account' }).press('ArrowRight')
  await expect(page.getByRole('tabpanel')).toContainText('Choose who')
  await page.goto('/#select')
  const picker = page.getByTestId('preview').getByRole('combobox', { name: 'Language' })
  await picker.press('Space')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expect(picker).toHaveValue('中文')
  await picker.selectOption('日本語')
  await expect(picker).toHaveValue('日本語')
  await page.getByRole('switch', { name: 'Disabled' }).click()
  await expect(picker).toBeDisabled()
})

test('source viewer exposes the Input file used by Field', async ({ page }) => {
  await page.goto('/#field')
  await page.getByRole('button', { name: 'Install' }).click()
  const modal = page.getByRole('dialog', { name: 'Field source' })
  await expect(modal.getByRole('region', { name: 'input.tsx' })).toContainText(
    'export function Input',
  )
})

test('AI guides work without JavaScript and match the install registry', async ({ request }) => {
  const base = 'https://akiyakiko.github.io/Komponents/'
  const ids: string[] = await (await request.get('/r/index.json')).json()
  const index = await (await request.get('/ai/index.json')).json()
  const short = await (await request.get('/llms.txt')).text()
  const full = await (await request.get('/llms-full.txt')).text()
  const tokens = await (await request.get('/ai/tokens.json')).json()
  const item = await (await request.get('/r/komponents-theme.json')).json()
  expect(index.components).toHaveLength(ids.length)
  expect(short).toContain(base + 'ai/design.md')
  expect(full).toContain('export interface MotionProps')
  expect(full).toContain(base + 'r/komponents-animations.json')
  for (const mode of ['light', 'dark']) {
    expect(tokens.modes.primary[mode]).toBe(item.cssVars[mode]['k-primary'])
  }
  for (const id of ids) {
    const path = 'ai/components/' + id + '.md'
    const doc = await (await request.get('/' + path)).text()
    expect(index.components).toContainEqual(
      expect.objectContaining({ id, docs: base + path, registry: base + 'r/' + id + '.json' }),
    )
    expect(short).toContain(base + path)
    expect(full).toContain(doc.trim())
    expect(doc).toContain('@/components/ui/' + id)
    expect(doc).toContain('## API')
    expect(doc).not.toContain('...options')
  }
})

test('registry metadata links the shared styles and motion exactly once', async ({ request }) => {
  const base = 'https://akiyakiko.github.io/Komponents/r/'
  const json = async (id: string) => (await request.get('/r/' + id + '.json')).json()
  const manifest = await json('registry')
  const ids: string[] = await json('index')
  const names = manifest.items.map((item: { name: string }) => item.name)
  expect(manifest.include).toBeUndefined()
  expect(registrySchema.safeParse(manifest).success).toBe(true)
  expect(new Set(names).size).toBe(ids.length + 4)
  expect(names).toHaveLength(ids.length + 4)
  expect(manifest.$schema).toBe('https://ui.shadcn.com/schema/registry.json')
  for (const item of manifest.items) {
    expect(item.description).toBeTruthy()
    expect(item.files?.[0]?.content).toBeUndefined()
    for (const url of item.registryDependencies ?? []) {
      expect(url.startsWith(base)).toBe(true)
      expect(names).toContain(url.slice(base.length, -5))
    }
  }
  const motion = await json('komponents-motion')
  expect(motion.type).toBe('registry:lib')
  expect(motion.files[0].path).toBe('registry/default/komponents-motion/lib/komponents-motion.ts')
  expect(motion.files[0].target).toBe('@lib/komponents-motion.ts')
  expect(motion.css).toBeUndefined()
  const animations = await json('komponents-animations')
  expect(animations.type).toBe('registry:style')
  expect(animations.registryDependencies).toEqual([base + 'komponents-theme.json'])
  expect(animations.css['@media (prefers-reduced-motion: no-preference)']).toHaveProperty(
    '@keyframes k-enter',
  )
  expect(motion.registryDependencies).toEqual([base + 'komponents-animations.json'])
  const styles = await json('komponents-styles')
  expect(styles.type).toBe('registry:style')
  expect(styles.registryDependencies).toEqual([base + 'komponents-theme.json'])
  expect(styles.css['.k-scroll']['scrollbar-color']).toContain('--k-scroll-thumb')
  expect((await json('komponents-theme')).cssVars.theme['color-k-primary']).toBe('var(--k-primary)')
  expect(JSON.stringify(styles.css)).not.toMatch(/\.k-rich|\.k-table-scroll|\.k-video\b/)
  expect((await json('table')).css['.k-data']).toBeTruthy()
  expect(JSON.stringify(styles.css)).not.toMatch(
    /k-select|k-scroll-rail|k-solid-badge|k-check-symbol|@keyframes/,
  )
  expect((await json('select')).css['.k-select option']).toBeDefined()
  expect((await json('scroll-area')).css['.k-scroll-rail']).toBeDefined()
  const button = await json('button')
  expect(button.css).toBeUndefined()
  expect(button.files[0].content).toMatch(/^'use client';\n/)
  const player = await json('video-player')
  expect(player.css).toHaveProperty('@container k-video (max-width: 555px)')
  expect(player.dependencies.join(' ')).toContain('lucide-react@')
  expect((await json('button')).dependencies.join(' ')).not.toContain('lucide-react')
})
