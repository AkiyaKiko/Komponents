import { test, expect } from '@playwright/test'

test('combobox filters, selects tags, removes and searches remotely', async ({ page }) => {
  await page.goto('/#combobox')
  const preview = page.getByTestId('preview')
  const box = preview.getByRole('combobox')
  await box.fill('to')
  await box.press('ArrowDown')
  await box.press('Enter')
  await expect(preview.getByLabel('Remove Kyoto')).toBeVisible()
  await preview.getByLabel('Remove Paris').click()
  await expect(preview.getByLabel('Remove Paris')).toHaveCount(0)
  await page.getByRole('switch', { name: 'Simulate remote search' }).click()
  await box.fill('ber')
  await expect(preview.getByRole('option')).toHaveCount(1)
  await expect(preview.getByRole('option')).toContainText('Berlin')
})
test('commands show empty results, run shortcuts and close the dialog', async ({ page }) => {
  await page.goto('/#command')
  const preview = page.getByTestId('preview')
  await page.keyboard.press('Control+k')
  const dialog = page.getByRole('dialog')
  const box = dialog.getByRole('combobox')
  await box.fill('unknown')
  await expect(dialog).toContainText('No matching commands')
  await box.fill('')
  await box.press('Alt+2')
  await expect(dialog).toBeHidden()
  await expect(preview).toContainText('Open file')
})
test('panels resize, collapse and restore with the keyboard', async ({ page }) => {
  await page.goto('/#resizable-panels')
  const split = page.getByTestId('preview').getByRole('separator')
  await split.press('ArrowRight')
  await expect(split).toHaveAttribute('aria-valuenow', '42')
  await split.press('Enter')
  await expect(split).toHaveAttribute('aria-valuenow', '0')
  await split.press('Enter')
  await expect(split).toHaveAttribute('aria-valuenow', '42')
  await split.press('End')
  await expect(split).toHaveAttribute('aria-valuenow', '80')
})
test('dates support keyboard selection and drawer dismisses', async ({ page }) => {
  await page.goto('/#calendar')
  const preview = page.getByTestId('preview')
  await preview.getByLabel('2026-06-12').press('ArrowRight')
  await expect(preview.getByLabel('2026-06-13')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(preview.getByLabel('2026-06-13')).toHaveAttribute('aria-pressed', 'true')
  await page.goto('/#date-picker')
  await preview.getByText('Select date').click()
  const date = page.getByRole('dialog').locator('button[aria-pressed]').first()
  const label = await date.getAttribute('aria-label')
  await date.click()
  await expect(preview).toContainText(label!)
  await page.goto('/#drawer')
  await preview.getByText('Open drawer').click()
  await page.getByRole('dialog').getByText('Done').click()
  await expect(page.getByRole('dialog')).toBeHidden()
})
test('form focuses invalid fields and reports success', async ({ page }) => {
  await page.goto('/#form')
  const preview = page.getByTestId('preview')
  await preview.getByText('Subscribe').click()
  await expect(preview.getByRole('alert')).toHaveText('Required')
  await expect(preview.getByRole('textbox')).toBeFocused()
  await preview.getByRole('textbox').fill('me@example.org')
  await preview.getByText('Subscribe').click()
  await expect(preview).toContainText('Submitted')
})
test('code copies without line numbers and images zoom and switch', async ({ page }) => {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/#code-block')
  const preview = page.getByTestId('preview')
  await preview.getByRole('button', { name: 'Copy', exact: true }).click()
  await expect(preview).toContainText('Copied')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/^const name/)
  await page.route('https://**/*', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50"/>',
    }),
  )
  await page.goto('/#image-preview')
  await preview.getByRole('img').click()
  const dialog = page.getByRole('dialog')
  const photo = dialog.getByRole('img')
  await expect(photo).toBeVisible()
  const before = (await photo.boundingBox())!
  const x = before.x + before.width * 0.35,
    y = before.y + before.height / 2
  await page.mouse.move(x, y)
  await page.mouse.wheel(0, -100)
  await expect(dialog).toContainText('122%')
  await expect
    .poll(async () => Math.abs((await photo.boundingBox())!.width - before.width * Math.exp(0.2)))
    .toBeLessThan(0.8)
  const enlarged = (await photo.boundingBox())!
  expect(Math.abs(enlarged.x + enlarged.width * 0.35 - x)).toBeLessThan(2)
  await page.mouse.down()
  await page.mouse.move(x + 45, y)
  await page.mouse.up()
  await expect(dialog).toBeVisible()
  expect((await photo.boundingBox())!.x - enlarged.x).toBeCloseTo(45, 0)
  await page.mouse.wheel(0, 100)
  await expect(dialog).toContainText('100%')
  await expect
    .poll(async () => Math.abs((await photo.boundingBox())!.width - before.width))
    .toBeLessThan(0.1)
  await dialog.getByLabel('Zoom in').click()
  await expect(dialog).toContainText('150%')
  await dialog.getByRole('button', { name: 'Next' }).click()
  await expect(dialog).toContainText('Mountain lake')
  await expect(dialog).toContainText('100%')
  await page.keyboard.press('ArrowLeft')
  await expect(dialog).toContainText('Coast')
  await page.keyboard.press('ArrowRight')
  await expect(dialog).toContainText('Mountain lake')
  for (const size of [
    { width: 1280, height: 720 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(size)
    await expect.poll(() => dialog.boundingBox()).toEqual({ x: 0, y: 0, ...size })
    const close = (await dialog.getByRole('button', { name: 'Close', exact: true }).boundingBox())!
    expect(close.x).toBeGreaterThan(size.width - 80)
    expect(close.y).toBeLessThan(40)
    for (const name of ['Previous', 'Next']) {
      const box = (await dialog.getByRole('button', { name }).boundingBox())!
      expect(Math.abs(box.y + box.height / 2 - size.height / 2)).toBeLessThan(2)
      expect(name === 'Previous' ? box.x : size.width - box.x - box.width).toBeLessThan(40)
    }
  }
  await dialog.getByRole('button', { name: 'Close', exact: true }).click()
  await expect(dialog).toBeHidden()
  await expect(preview.getByRole('button', { name: 'Mountain lake' })).toBeFocused()
  await preview.getByRole('img').click()
  await page.mouse.click(80, 170)
  await expect(dialog).toBeHidden()
  await preview.getByRole('img').click()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('pagination sorts all rows before paging and resets on filtering', async ({ page }) => {
  await page.goto('/#table')
  const preview = page.getByTestId('preview')
  await page
    .getByLabel(/Rows per page/)
    .first()
    .fill('2')
  await preview.getByRole('button', { name: 'Next', exact: true }).click()
  await expect(preview).toContainText('Migration')
  await preview.getByLabel('Sort by Project').click()
  await expect(preview.getByRole('navigation', { name: 'Table pages' })).toContainText('1 / 2')
  await expect(preview).toContainText('Design kit')
  await preview.getByLabel('Filter Project').fill('Registry')
  await expect(preview).toContainText('Registry')
  await expect(preview.getByRole('button', { name: 'Next', exact: true })).toBeDisabled()
})
test('panel drag saves the constrained layout', async ({ page }) => {
  await page.goto('/#resizable-panels')
  await page.getByRole('switch', { name: 'Remember layout' }).click()
  const split = page.getByRole('separator', { name: 'Resize panes' })
  const box = (await split.boundingBox())!
  await page.mouse.move(box.x + 4, box.y + 8)
  await page.mouse.down()
  await page.mouse.move(box.x + 450, box.y + 8)
  await page.mouse.up()
  await expect(split).toHaveAttribute('aria-valuenow', '80')
  await expect.poll(() => page.evaluate(() => localStorage.getItem('demo-split'))).toBe('80')
})

test('a labeled divider switches orientation and the drawer handle dismisses on drag', async ({
  page,
}) => {
  await page.goto('/#separator')
  const preview = page.getByTestId('preview')
  await page.getByLabel('Divider text').fill('or')
  await expect(preview.getByRole('separator', { name: 'or' })).toBeVisible()
  await page.getByLabel('Orientation', { exact: true }).selectOption('vertical')
  await expect(preview.getByRole('separator', { name: 'or' })).toHaveAttribute(
    'aria-orientation',
    'vertical',
  )
  await page.goto('/#drawer')
  await preview.getByText('Open drawer').click()
  const dialog = page.getByRole('dialog')
  await dialog.locator('[data-drawer-handle]').click({ trial: true })
  const box = (await dialog.locator('[data-drawer-handle]').boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + 4)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2, box.y + 75)
  await page.mouse.up()
  await expect(dialog).toBeHidden()
})

test('drawer follows each edge, snaps back and dismisses outward', async ({ page }) => {
  await page.goto('/#drawer')
  for (const side of ['top', 'bottom', 'left', 'right']) {
    await page.getByLabel('Edge', { exact: true }).selectOption(side)
    await page.getByTestId('preview').getByText('Open drawer').click()
    const panel = page.getByRole('dialog')
    await expect(panel).toHaveAttribute('data-edge', side)
    const grip = panel.locator('[data-drawer-handle]')
    const horizontal = side === 'left' || side === 'right'
    const sign = side === 'left' || side === 'top' ? -1 : 1
    const axis = horizontal ? 'x' : 'y'
    await grip.click({ trial: true })
    const start = (await panel.boundingBox())!
    const b = (await grip.boundingBox())!
    const x = b.x + b.width / 2,
      y = b.y + b.height / 2
    const drag = (offset: number) =>
      page.mouse.move(x + (horizontal ? sign * offset : 0), y + (horizontal ? 0 : sign * offset))
    await drag(0)
    await page.mouse.down()
    await drag(24)
    await expect
      .poll(async () => Math.round((await panel.boundingBox())![axis] - start[axis]))
      .toBe(sign * 24)
    await page.mouse.up()
    await expect
      .poll(async () => Math.round((await panel.boundingBox())![axis] - start[axis]))
      .toBe(0)
    await drag(0)
    await page.mouse.down()
    await drag(78)
    await page.mouse.up()
    await expect(panel).toBeHidden()
  }
})
