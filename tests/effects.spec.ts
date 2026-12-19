import { test, expect } from '@playwright/test'

test('notification countdown stays anchored to the screen edge and stagger queues the burst', async ({
  page,
}) => {
  await page.goto('/#notification')
  await page.getByRole('switch', { name: 'Motion' }).click()
  await page.getByRole('switch', { name: 'Stagger' }).click()
  await page.getByLabel('Interval (ms)').fill('650')
  await page.getByLabel('Visible limit').selectOption('3')
  await page.getByRole('button', { name: 'Queue 10' }).click()
  const rows = page.locator('[data-notice][aria-hidden=false]')
  await expect(rows).toHaveCount(1)
  await expect(rows).toHaveCount(3)
  const bar = rows.first().locator('[data-countdown]')
  const origin = () =>
    bar.evaluate((el) => parseFloat(getComputedStyle(el).transformOrigin) / el.clientWidth)
  await expect.poll(origin).toBeCloseTo(1)
  await page.getByLabel('Position', { exact: true }).selectOption('bottom-left', { force: true })
  await expect.poll(origin).toBe(0)
})

test('slider drag bubble tracks custom values, closes on release and can be disabled', async ({
  page,
}) => {
  await page.goto('/#slider')
  await page.getByLabel('Maximum').fill('250')
  await page.getByLabel('Default value').fill('125')
  const thumb = page.getByRole('slider')
  await expect(thumb).toHaveAttribute('aria-valuemax', '250')
  await expect(thumb).toHaveAttribute('aria-valuenow', '125')
  const bubble = thumb.locator('.k-slider-value')
  await thumb.hover()
  await page.mouse.down()
  await expect(bubble).toHaveText('125')
  const box = await thumb.boundingBox()
  await page.mouse.move(box!.x + 65, box!.y + 5)
  expect(Number(await thumb.getAttribute('aria-valuenow'))).toBeGreaterThan(125)
  await expect(bubble).toHaveText((await thumb.getAttribute('aria-valuenow'))!)
  await page.mouse.up()
  await expect(bubble).toHaveCount(0)
  await page.getByRole('switch', { name: 'Value bubble' }).click()
  await thumb.hover()
  await page.mouse.down()
  await expect(bubble).toHaveCount(0)
  await page.mouse.up()
})

test('stack staggers both entrance and exit, and select uses themed items', async ({ page }) => {
  await page.goto('/#stack')
  const enable = async () => {
    await page.getByRole('switch', { name: 'Motion' }).click()
    await page.getByRole('switch', { name: 'Stagger' }).click()
  }
  await enable()
  const steps = page.locator('[data-k-step]')
  await expect(steps).toHaveCount(3)
  await expect(steps.nth(2)).toHaveCSS('animation-delay', '0.16s')
  await page.getByRole('button', { name: 'Play exit' }).click()
  await expect(page.locator('[data-k-list]')).toHaveCSS('animation-name', 'k-list-exit')
  await expect(steps.nth(2)).toHaveCSS('animation-name', 'k-exit')
  await expect(steps.nth(2)).toBeHidden()
  await page.goto('/#select')
  await enable()
  await page.getByRole('combobox', { name: 'Team' }).click()
  await expect(page.getByRole('option', { name: 'Engineering' })).toHaveCSS(
    'animation-delay',
    '0.08s',
  )
  await expect(page.getByRole('listbox')).toHaveCSS('background-color', 'rgb(255, 255, 255)')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('listbox')).toHaveCount(0)
})

test('skeleton sweeps, spinner variants and reduced motion', async ({ page }) => {
  await page.goto('/#skeleton')
  await page.getByRole('switch', { name: 'Motion' }).click()
  const stripe = page.locator('[data-k-sweep]').first()
  const animation = () => stripe.evaluate((el) => getComputedStyle(el, '::after').animationName)
  await expect.poll(animation).toBe('k-sweep')
  await page.getByRole('switch', { name: 'Stagger' }).click()
  await expect(page.locator('[data-k-step]').nth(1)).toHaveCSS('animation-delay', '0.08s')
  await page.getByRole('button', { name: 'Wave', exact: true }).click()
  await page.getByLabel('Direction').selectOption('up-left')
  await expect(stripe).toHaveAttribute('data-k-sweep', 'wave')
  await expect(stripe).toHaveCSS('--k-y', '-110%')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(animation).toBe('none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#spinner')
  for (const [variant, name] of Object.entries({
    dots: 'k-dot',
    pulse: 'k-pulse',
    orbit: 'k-turn',
    ring: 'k-turn',
  })) {
    await page.getByLabel('Variant').selectOption(variant)
    await expect(page.locator('[data-k-spinner] > :first-child')).toHaveCSS('animation-name', name)
  }
})

test('toast honors the selected timeout', async ({ page }) => {
  await page.goto('/#toast')
  await page.getByLabel('Duration (ms)').fill('700')
  await page.getByRole('button', { name: 'Show notification' }).click()
  const title = page.getByText('Saved', { exact: true }).first()
  await expect(title).toBeVisible()
  await expect(title).toBeHidden({ timeout: 2400 })
})
