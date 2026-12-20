import { test, expect } from '@playwright/test'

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
    expect(item.files[1].path).toBe('ui/komponents-motion.ts')
    expect(item.css['@media (prefers-reduced-motion: no-preference)']).toHaveProperty(
      '@keyframes k-enter',
    )
    expect(item.files[0].content).not.toMatch(/@komponents|\.\.\/\.\.\/lib|komponents /)
    expect(item.files[0].content).toContain('@/lib/utils')
    expect(item.cssVars.theme['color-k-primary']).toBe('var(--k-primary)')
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
  const item = await (await request.get('/r/button.json')).json()
  expect(index.components).toHaveLength(ids.length)
  expect(short).toContain(base + 'ai/design.md')
  expect(full).toContain('export interface MotionProps')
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
