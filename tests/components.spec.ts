import { test, expect } from '@playwright/test'

test('table sorts numbers, filters by column, edits and cancels', async ({ page }) => {
  await page.goto('/#table')
  const t = page.getByTestId('preview')
  await t.getByLabel('Sort by Tasks').click()
  await expect(t.locator('tbody tr').first()).toContainText('Migration')
  await t.getByLabel('Sort by Tasks').click()
  await expect(t.locator('tbody tr').first()).toContainText('Registry')
  await t.getByLabel('Filter Owner').fill('alex')
  await expect(t.locator('tbody tr')).toHaveCount(2)
  await t.getByLabel('Filter Status').fill('done')
  await expect(t.locator('tbody tr')).toHaveCount(1)
  await t.getByText('Reset view').click()
  await t.getByText('Mina', { exact: true }).dblclick()
  await t.getByLabel('Edit Owner').fill('New name')
  await page.keyboard.press('Escape')
  await expect(t.getByText('Mina', { exact: true })).toBeVisible()
  await page.getByLabel('Edit on').selectOption('click')
  await t.getByText('Mina', { exact: true }).click()
  await t.getByLabel('Edit Owner').fill('Rin')
  await page.keyboard.press('Enter')
  await expect(t.getByText('Rin', { exact: true })).toBeVisible()
  await page.getByRole('switch', { name: 'Editable cells' }).click()
  await t.getByText('Rin', { exact: true }).dblclick()
  await expect(t.getByLabel('Edit Owner')).toHaveCount(0)
})

test('table batch changes touch only the selected intersection, undo restores removal', async ({
  page,
}) => {
  await page.goto('/#table')
  const t = page.getByTestId('preview')
  const choose = async (label: string) => t.getByLabel('Select ' + label, { exact: true }).check()
  await choose('row 1')
  await choose('row 3')
  await choose('column Owner')
  await choose('column Status')
  await t.getByText('Highlight', { exact: true }).click()
  await t.getByText('Strike', { exact: true }).click()
  await expect(t.locator('tbody [data-strike=true]')).toHaveCount(12)
  await t.getByLabel('Batch value').fill('Updated')
  await t.getByText('Apply', { exact: true }).click()
  await expect(t.getByText('Updated', { exact: true })).toHaveCount(4)
  await expect(t.getByText('Mina', { exact: true })).toBeVisible()
  await choose('column Status')
  await t.getByText('Delete columns').click()
  await expect(t.locator('th[data-remove]')).toHaveCSS('animation-name', 'k-remove-col')
  await expect(t.getByLabel('Filter Status')).toHaveCount(0)
  await t.getByText('Undo').click()
  await expect(t.getByLabel('Filter Status')).toBeVisible()
  await choose('row 1')
  await t.getByText('Delete rows').click()
  await expect(t.locator('tr[data-remove]')).toHaveCSS('animation-name', 'k-remove-row')
  await expect(t.locator('tbody tr')).toHaveCount(3)
  await t.getByText('+ Row', { exact: true }).click()
  await t.getByLabel('Edit Project').fill('Reports')
  await page.keyboard.press('Enter')
  await t.getByText('+ Column', { exact: true }).click()
  await t.getByLabel('Rename Column 5').fill('Notes')
  await page.keyboard.press('Enter')
  await expect(t.getByLabel('Filter Notes')).toBeVisible()
  await expect(t.getByText('Reports', { exact: true })).toBeVisible()
})

test('theme controls, required single selection and compact tabs', async ({ page }) => {
  const preview = page.getByTestId('preview')
  for (const [id, role] of [
    ['button-group', 'radio'],
    ['label', 'checkbox'],
  ] as const) {
    await page.goto('/#' + id)
    const input = preview.getByRole(role).last()
    await expect(input).toHaveCSS('appearance', 'none')
    await input.click()
    await expect(input).toBeChecked()
  }
  await page.goto('/#toggle-group')
  const selected = preview.locator('[data-state=on]')
  await selected.click()
  await expect(selected).toHaveText('Center')
  await preview.getByText('Left').click()
  await expect(selected).toHaveText('Left')
  await page.getByRole('switch', { name: 'Allow empty selection' }).click()
  await selected.click()
  await expect(selected).toHaveCount(0)
  await page.goto('/#tabs')
  const list = page.getByRole('tablist')
  const width = (await list.boundingBox())!.width
  await page.getByRole('tab', { name: 'Privacy' }).click()
  expect((await list.boundingBox())!.width).toBeCloseTo(width)
  await page.goto('/#separator')
  await page.getByRole('switch', { name: 'Motion' }).click()
  await page.getByText('Play exit', { exact: true }).click()
  await expect(preview.getByText(/Profile/)).toBeHidden()
})

test('progress shapes, fill effects and delayed page loader', async ({ page }) => {
  await page.goto('/#progress')
  const progress = page.getByRole('progressbar')
  await expect(progress).toContainText('65%')
  await page.getByLabel('Fill effect').selectOption('fluid')
  await expect(progress.locator('svg')).toHaveCSS('animation-name', 'k-liquid')
  await page.getByLabel('Shape').selectOption('gauge')
  await page.getByLabel('Radius (px)').fill('50')
  await page.getByLabel('Angle (°)').fill('180')
  await expect(progress.locator('svg')).toHaveAttribute('viewBox', '0 0 100 54.5')
  await page.getByLabel('Angle (°)').fill('360')
  await expect(progress.locator('svg')).toHaveAttribute('viewBox', '0 0 100 100')
  await page.getByLabel('Angle (°)').fill('240')
  await page.getByLabel('Radius (px)').fill('90')
  await page.getByLabel('Direction', { exact: true }).selectOption('counterclockwise')
  await expect(progress).toHaveCSS('width', '180px')
  await expect(progress.locator('svg')).toHaveAttribute('data-direction', 'counterclockwise')
  await expect(progress.locator('svg')).toHaveAttribute('data-angle', '240')
  await expect(progress.locator('svg')).not.toHaveAttribute('viewBox', '0 0 100 100')
  await page.getByRole('switch', { name: 'Show value' }).click()
  await expect(progress.locator('.k-slider-value')).toHaveCount(0)
  await page.goto('/#page-progress')
  await page.getByRole('button', { name: 'Start navigation' }).click()
  await expect(progress).toBeVisible()
  await expect(progress).toHaveCSS('top', '0px')
  await page.getByRole('button', { name: 'Finish navigation' }).click()
  await expect(progress).toHaveCount(0)
  await page.getByRole('switch', { name: 'Automatic progress' }).click()
  await page.getByLabel('Manual progress (%)').fill('75')
  await page.getByRole('button', { name: 'Start navigation' }).click()
  await expect(progress).toHaveAttribute('aria-valuenow', '75')
  await page.getByRole('button', { name: 'Finish navigation' }).click()
  await expect(progress).toHaveCount(0)
  await page.getByLabel('Start delay (ms)').fill('750')
  await page.getByRole('button', { name: 'Start navigation' }).click()
  await page.getByRole('button', { name: 'Finish navigation' }).click()
  await page.waitForTimeout(800)
  await expect(progress).toHaveCount(0)
})

test('overlay controls and hover delays are passed to rendered content', async ({ page }) => {
  await page.goto('/#dialog')
  await page.getByLabel('Position', { exact: true }).selectOption('bottom-right')
  await page.getByRole('button', { name: 'Open dialog' }).click()
  await expect(page.getByRole('dialog')).toHaveCSS('right', '16px')
  await expect(page.getByRole('dialog')).toHaveCSS('bottom', '16px')
  await page.keyboard.press('Escape')
  for (const id of ['popover', 'dropdown-menu', 'context-menu', 'tooltip', 'hover-card']) {
    await page.goto('/#' + id)
    await page.getByLabel('Side', { exact: true }).selectOption('left')
    const trigger = page.getByTestId('preview').locator('.sample>*').first()
    if (id === 'tooltip' || id === 'hover-card') {
      await page.getByLabel('Hover delay (ms)').fill('350')
      await trigger.hover()
      await expect(page.locator('.k-popup-arrow')).toHaveCount(0)
    } else await trigger.click({ button: id === 'context-menu' ? 'right' : 'left' })
    await expect(page.locator('[data-side=left] .k-popup-arrow').first()).toBeVisible()
    await page.keyboard.press('Escape')
    await page.mouse.move(0, 0)
  }
})

test('native picker, alert variants, layout controls and source registry', async ({
  page,
  request,
}) => {
  const names: string[] = await (await request.get('/r/index.json')).json()
  expect(names).not.toContain('toast')
  expect(names).toContain('page-progress')
  await page.goto('/#select')
  const picker = page.getByTestId('preview').getByLabel('Language')
  if (await picker.evaluate(() => CSS.supports('appearance', 'base-select'))) {
    const rotation = () => picker.evaluate((el) => getComputedStyle(el, '::picker-icon').transform)
    const original = await rotation()
    await picker.click()
    await expect.poll(rotation).not.toBe(original)
    await page.keyboard.press('Escape')
    await expect.poll(rotation).toBe(original)
  }
  await page.goto('/#alert')
  await page.getByLabel('Variant').selectOption('destructive')
  await expect(page.getByTestId('preview').getByRole('alert')).toBeVisible()
  await page.goto('/#container')
  await page.getByRole('button', { name: 'Horizontal' }).click()
  await page.getByLabel('Justify', { exact: true }).selectOption('between')
  await expect(page.getByTestId('preview').locator('.sample>*')).toHaveCSS(
    'justify-content',
    'space-between',
  )
})

test('shortcut separators, labels, field feedback and table tools exit with their controls', async ({
  page,
}) => {
  for (const id of ['kbd', 'switch', 'checkbox', 'field', 'table']) {
    await page.goto('/#' + id)
    await page.getByRole('switch', { name: 'Motion', exact: true }).click()
    await page.getByLabel('Animation (ms)').selectOption('160')
    const group = page.locator('.sample > *').first()
    await expect(group).toHaveAttribute('data-k-motion', 'fade')
    if (id === 'switch') {
      const thumb = group.locator('[data-k-thumb]')
      await expect(thumb).toHaveCSS('transition-property', 'translate')
      await group.click()
      await expect(group.getByRole('switch')).not.toBeChecked()
    }
    await page.getByRole('button', { name: 'Play exit' }).click()
    await expect(group).toBeHidden()
    await page.getByRole('button', { name: 'Play entrance' }).click()
    await expect(group).toBeVisible()
  }
})

test('accordion interpolates panel height in both directions and respects reduced motion', async ({
  page,
}) => {
  await page.goto('/#accordion')
  await page.getByRole('switch', { name: 'Motion' }).click()
  await page.getByLabel('Animation (ms)').selectOption('800')
  const first = page.getByRole('button', { name: 'What is included?' })
  const panel = page.locator('.k-fold').first()
  const height = await panel.evaluate((el) => el.getBoundingClientRect().height)
  for (const name of ['k-collapse', 'k-expand']) {
    await first.click()
    await expect(panel).toHaveCSS('animation-name', new RegExp(name))
    const intermediate = await panel.evaluate((el) => {
      for (const animation of el.getAnimations()) animation.currentTime = 400
      return el.getBoundingClientRect().height
    })
    expect(intermediate).toBeGreaterThan(0)
    expect(intermediate).toBeLessThan(height)
    if (name === 'k-collapse') await expect(panel).toBeHidden()
    else
      await expect
        .poll(() => panel.evaluate((el) => el.getBoundingClientRect().height))
        .toBe(height)
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await first.click()
  await expect(panel).toBeHidden()
  await expect(panel).toHaveCSS('animation-name', 'none')
})

test('tabs reserve the larger panel, sequence exits and move the indicator without moving the list', async ({
  page,
}) => {
  await page.goto('/#tabs')
  const tabs = page.locator('.k-tabs')
  const list = page.getByRole('tablist')
  const account = page.getByRole('tab', { name: 'Account' })
  const privacy = page.getByRole('tab', { name: 'Privacy' })
  const box = await tabs.boundingBox()
  const initialList = await list.boundingBox()
  await privacy.click()
  expect(await tabs.boundingBox()).toEqual(box)
  await page.getByRole('switch', { name: 'Motion' }).click()
  await page.getByLabel('Animation (ms)').selectOption('1200')
  const inactive = tabs.locator('[data-state=inactive][role=tabpanel]')
  await expect(inactive).toHaveCSS('animation-name', 'none')
  const indicator = () => list.evaluate((el) => getComputedStyle(el, '::before').transform)
  const from = await indicator()
  await account.click()
  const active = page.getByRole('tabpanel')
  await expect(active).toHaveCount(1)
  await expect(inactive).toHaveAttribute('inert', '')
  await expect(inactive).toHaveCSS('animation-name', 'k-exit')
  await expect(active).toHaveCSS('animation-name', 'k-enter')
  await expect(active).toHaveCSS('opacity', '0')
  await expect.poll(indicator).not.toBe(from)
  expect(await tabs.boundingBox()).toEqual(box)
  await expect(active).toHaveCSS('opacity', '1')
  await expect(inactive).toBeHidden()
  expect(await list.boundingBox()).toEqual(initialList)
  await privacy.click()
  await account.click()
  await account.press('ArrowRight')
  await expect(active).toContainText('Choose who')
  await expect(inactive).toBeHidden()
  expect(await tabs.boundingBox()).toEqual(box)
  expect(await list.boundingBox()).toEqual(initialList)
})

test('dialog text and actions have separate layouts in the preview and copied source', async ({
  page,
}) => {
  for (const [id, open] of [
    ['dialog', 'Open dialog'],
    ['alert-dialog', 'Remove draft'],
    ['sheet', 'View details'],
  ] as const) {
    await page.goto('/#' + id)
    await page.getByLabel('Text alignment', { exact: true }).selectOption('right')
    await page.getByLabel('Text gap', { exact: true }).selectOption('lg')
    await page.getByLabel('Button direction').selectOption('vertical')
    await page.getByLabel('Button alignment').selectOption('start')
    const usage = page.getByRole('region', { name: 'Usage' })
    await expect(usage).toContainText('textAlign="right"')
    await expect(usage).toContainText('align="start"')
    await expect(usage).not.toContainText('dialog-layout.example')
    await page.getByRole('button', { name: open }).click()
    const modal = page.getByRole(id === 'alert-dialog' ? 'alertdialog' : 'dialog')
    const header = modal.getByRole('heading').locator('..')
    const footer = modal.getByRole('button').first().locator('..')
    await expect(header).toHaveCSS('text-align', 'right')
    await expect(header).toHaveCSS('gap', '24px')
    await expect(footer).toHaveCSS('gap', '8px')
    await expect(footer).toHaveCSS('flex-direction', 'column')
    await expect(footer).toHaveCSS('align-items', /start/)
    await page.keyboard.press('Escape')
  }
})
