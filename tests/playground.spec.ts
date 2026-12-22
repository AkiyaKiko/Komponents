import { test, expect } from '@playwright/test'

test('controls, copy and reset reflect the same button', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  const sample = page.getByTestId('preview').getByRole('button')
  const code = page.getByRole('region', { name: 'Usage' }).locator('code')
  await expect(sample).toHaveAccessibleName('Create project')
  await expect(sample).toHaveCSS('height', '44px')
  await expect(sample).toHaveCSS('background-color', 'rgb(93, 97, 181)')
  await page.getByLabel('Label', { exact: true }).fill('Save <draft> & {data}')
  await page.getByLabel('Variant').selectOption('outline')
  await page.getByRole('button', { name: 'Large' }).click()
  await expect(sample).toHaveText('Save <draft> & {data}')
  await expect(sample).toHaveCSS('height', '52px')
  await expect(code).toContainText('variant="outline" size="lg"')
  await expect(code).toContainText('{"Save <draft> & {data}"}')
  await page.getByRole('switch', { name: 'Loading' }).click()
  await expect(sample).toBeDisabled()
  await expect(code).toContainText('loading')
  await page.getByRole('button', { name: 'Copy' }).click()
  await expect(page.getByText('Copied')).toBeVisible()
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  expect(copied.replaceAll('\r\n', '\n')).toBe((await code.textContent())?.trimEnd())
  await page.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(sample).toHaveText('Create project')
  await expect(sample).toBeEnabled()
})

test('utility styles do not leak into the host page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('preview').getByRole('button')).toBeVisible()
  await page.evaluate(() => {
    const host = document.createElement('div')
    host.className = 'grid bg-primary p-6'
    host.id = 'host'
    document.body.append(host)
  })
  await expect(page.locator('#host')).toHaveCSS('display', 'block')
  await expect(page.locator('#host')).toHaveCSS('padding-left', '0px')
  await expect(page.locator('#host')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
})

test('navigation, theme persistence and configurable demos', async ({ page }) => {
  await page.goto('/#input')
  const panel = page.getByTestId('preview')
  await panel.getByRole('textbox').fill('a@example.com')
  await page.getByRole('switch', { name: 'Invalid' }).click()
  await expect(panel.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  await page.getByRole('button', { name: 'dark theme' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)
  await expect(panel.getByRole('textbox')).toHaveCSS('background-color', 'rgb(33, 34, 41)')
  await page.getByRole('button', { name: 'light theme' }).click()
  for (const name of ['Badge', 'Card', 'Container', 'Stack', 'Grid', 'Button']) {
    await page.getByRole('link', { name, exact: true }).click()
    await expect(page.getByRole('heading', { name, level: 1 })).toBeVisible()
    await expect(page.getByRole('region', { name: 'Usage' })).toContainText('<' + name)
    await expect(panel.locator('.sample > *')).toBeVisible()
  }
  await page.keyboard.press('/')
  await page.getByRole('textbox', { name: 'Search components' }).fill('grid')
  await page.keyboard.press('Enter')
  await page.getByRole('button', { name: '4', exact: true }).click()
  await expect(panel.locator('.grid')).toHaveClass(/grid-cols-4/)
})

test('mobile navigation, grid toggle, zoom and fullscreen preview', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Browse components' }).click()
  await page.getByRole('link', { name: 'Badge' }).click()
  await page.getByRole('button', { name: 'Toggle dot grid' }).click()
  await expect(page.getByTestId('preview')).not.toHaveClass(/dotted/)
  await page.getByRole('button', { name: 'Expand preview' }).click()
  await page.getByRole('button', { name: 'Zoom in' }).click()
  await expect(page.getByText('125%')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByTestId('preview')).toHaveText('Published')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('properties adapt to the available panel width without resetting edits', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/#dialog')
  const panel = page.getByRole('region', { name: 'Properties' })
  const groups = panel.locator('.property-group')
  await expect(groups).toHaveCount(2)
  const columns = () =>
    groups.evaluateAll(
      (nodes) => new Set(nodes.map((node) => node.getBoundingClientRect().left)).size,
    )
  await expect.poll(columns).toBe(2)
  await panel.getByLabel('Text alignment', { exact: true }).selectOption('right')
  await panel.getByRole('button', { name: 'Primary', exact: true }).click()
  const label = panel.getByLabel('Primary label')
  await label.fill('Apply')
  for (const [width, count] of [
    [1280, 1],
    [900, 2],
    [390, 1],
    [1920, 2],
  ] as const) {
    await page.setViewportSize({ width, height: 840 })
    await expect.poll(columns).toBe(count)
    await expect(label).toHaveValue('Apply')
    await expect(panel.getByLabel('Text alignment', { exact: true })).toHaveValue('right')
    expect(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  }
})

test('design styles update colors and geometry without resetting state or dark mode', async ({
  page,
}) => {
  await page.goto('/#input')
  const design = page.getByRole('combobox', { name: 'Design style' })
  const input = page.getByTestId('preview').getByRole('textbox')
  await input.fill('keep this')
  await design.selectOption('grid')
  await expect(input).toHaveCSS('border-radius', '3px')
  await expect(input).toHaveValue('keep this')
  await page.getByRole('button', { name: 'dark theme' }).click()
  await expect(input).toHaveCSS('background-color', 'rgb(20, 37, 34)')
  await design.selectOption('bloom')
  await expect(input).toHaveCSS('border-radius', '16px')
  await expect(input).toHaveCSS('background-color', 'rgb(43, 32, 41)')
  await page.reload()
  await expect(design).toHaveValue('bloom')
  await page.goto('/#dialog')
  await page.getByTestId('preview').getByRole('button').click()
  await expect(page.getByRole('dialog', { name: 'Project details' })).toHaveCSS(
    'background-color',
    'rgb(43, 32, 41)',
  )
})

test('Button asChild applies themed hover colors to links and respects disabled state', async ({
  page,
}) => {
  await page.goto('/#button')
  await page.getByRole('switch', { name: 'Render as link' }).click()
  const link = page.getByTestId('preview').getByRole('link')
  await link.hover()
  await expect(link).toHaveCSS('background-color', 'rgb(80, 84, 166)')
  await page.getByRole('switch', { name: 'Disabled' }).click()
  await link.hover()
  await expect(link).toHaveCSS('background-color', 'rgb(93, 97, 181)')
})
