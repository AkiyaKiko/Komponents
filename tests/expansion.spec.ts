import { test, expect } from '@playwright/test'

test('live events discard stale rows and expire without a countdown', async ({ page }) => {
  await page.goto('/#notification')
  await page.getByLabel('Order', { exact: true }).selectOption('newest-first')
  await page.getByLabel('Overflow', { exact: true }).selectOption('discard-oldest')
  await page.getByLabel('Visible limit').selectOption('4')
  await page.getByLabel('Duration (ms)', { exact: true }).selectOption('3200')
  for (const name of ['Countdown bar', 'Close button', 'Pause on hover'])
    await page.getByRole('switch', { name }).click()
  await page.getByRole('button', { name: 'Queue 10' }).click()
  const rows = page.locator('[data-notice]')
  await expect(rows.locator('strong')).toHaveText([
    'Export #10',
    'Export #9',
    'Export #8',
    'Export #7',
  ])
  await expect(page.locator('[data-countdown]')).toHaveCount(0)
  await expect(rows.locator('button')).toHaveCount(0)
  await expect(page.getByTestId('preview')).toContainText('4 visible · 0 waiting')
  await expect(rows).toHaveCount(0, { timeout: 6000 })
})
test('scroll area separates the two scroll axes', async ({ page }) => {
  await page.goto('/#scroll-area')
  const viewport = page.getByLabel('Versions')
  for (const axis of ['vertical', 'horizontal', 'both']) {
    await page.getByLabel('Orientation').selectOption(axis)
    await expect
      .poll(() =>
        viewport.evaluate((el) => [
          el.scrollWidth > el.clientWidth,
          el.scrollHeight > el.clientHeight,
        ]),
      )
      .toEqual([axis !== 'vertical', axis !== 'horizontal'])
  }
})
test('mobile file trigger accepts video and rejects invalid drops', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/#file-picker')
  await page.getByLabel('Accept', { exact: true }).fill('video/*')
  await page.getByRole('switch', { name: 'Multiple' }).click()
  const preview = page.getByTestId('preview')
  const trigger = preview.getByRole('button').first()
  const chooser = page.waitForEvent('filechooser')
  await trigger.press('Enter')
  const name = 'long'.repeat(50) + '.mp4'
  await (await chooser).setFiles({ name, mimeType: 'video/mp4', buffer: Buffer.from('video') })
  await expect(preview.getByTitle(name)).toBeVisible()
  await trigger.evaluate((el) => {
    const dataTransfer = new DataTransfer()
    dataTransfer.items.add(new File(['a'], 'test.txt'))
    el.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }))
  })
  await expect(preview.getByRole('alert')).toContainText('Expected video/*')
  await expect(preview.getByTitle(name)).toBeVisible()
})

test('dark application scopes propagate to persistent portal notifications', async ({ page }) => {
  await page.goto('/#notification')
  await page.setViewportSize({ width: 375, height: 800 })
  await page.getByTestId('preview').evaluate((el) => el.classList.add('dark'))
  await page.getByLabel('Duration (ms)').selectOption('0')
  await page.getByRole('button', { name: 'Show notification' }).click()
  const portal = page.locator('[data-notification-stack]')
  await expect(portal).toHaveClass(/komponents-dark/)
  await expect(portal.locator('[data-countdown]')).toHaveCount(0)
  expect((await portal.boundingBox())!.width).toBeLessThanOrEqual(343)
  await page.getByTestId('preview').evaluate((el) => el.classList.remove('dark'))
  await expect(portal).not.toHaveClass(/komponents-dark/)
  await page.getByRole('button', { name: 'Clear', exact: true }).click()
  await expect(portal).toHaveCount(0)
})

test('compact collections wrap long IDs and keep keyboard targets separate', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 810 })
  const preview = page.getByTestId('preview')
  for (const [id, label] of [
    ['list', 'Item title'],
    ['description-list', 'Item value'],
    ['empty', 'Description'],
  ] as const) {
    await page.goto('/#' + id)
    await page
      .getByRole('region', { name: 'Properties' })
      .getByLabel(label, { exact: true })
      .fill('abc'.repeat(90))
    await expect(preview).toContainText('abc'.repeat(90))
    expect(
      await preview.evaluate((el) =>
        Array.from(el.querySelectorAll('li,dd,[data-k-axis],.sample')).every(
          (node) => node.scrollWidth <= node.clientWidth + 1,
        ),
      ),
    ).toBe(true)
    if (id === 'list') {
      expect(await preview.locator('a a,button button,a button,button a').count()).toBe(0)
      await page.getByRole('switch', { name: 'Empty list' }).click()
      await expect(preview).toContainText('No items')
    }
  }
  await expect(page.getByRole('region', { name: 'Usage' })).not.toContainText('...primaryButton')
  const chooser = page.waitForEvent('filechooser')
  await preview.getByRole('button', { name: 'Choose file' }).press('Enter')
  await (await chooser).setFiles([])
})

test('badges maintain readable contrast across every tone and appearance', async ({ page }) => {
  await page.goto('/#badge')
  const badge = page.getByTestId('preview').getByText('Published', { exact: true })
  const luminance = (rgb: string) => {
    const parts = rgb
      .match(/\d+/g)!
      .slice(0, 3)
      .map((value) => Number(value) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return parts[0]! * 0.2126 + parts[1]! * 0.7152 + parts[2]! * 0.0722
  }
  for (const theme of ['light', 'dark']) {
    await page.getByRole('button', { name: theme + ' theme' }).click()
    for (const appearance of ['solid', 'outline', 'soft']) {
      await page.getByLabel('Appearance').selectOption(appearance)
      for (const variant of ['neutral', 'primary', 'success', 'info', 'warning', 'destructive']) {
        await page.getByLabel('Variant', { exact: true }).selectOption(variant)
        const colors = await badge.evaluate((el) => {
          let surface: Element | null = el
          while (surface && getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)')
            surface = surface.parentElement
          return [
            getComputedStyle(el).color,
            surface ? getComputedStyle(surface).backgroundColor : 'rgb(255,255,255)',
          ]
        })
        const [lo, hi] = colors.map(luminance).sort((a, b) => a - b)
        expect(
          (hi! + 0.05) / (lo! + 0.05),
          [theme, variant, appearance, ...colors].join(' '),
        ).toBeGreaterThanOrEqual(4.5)
      }
    }
  }
})
test('avatar fallback, clipping, status and reduced motion', async ({ page }) => {
  await page.goto('/#avatar')
  const preview = page.getByTestId('preview')
  await expect(preview.getByText('AK')).toBeVisible()
  await page.getByLabel('Image URL').fill('./mark.svg')
  const avatar = preview.getByRole('img', { name: 'Akiya' })
  await expect(avatar).toBeVisible()
  await expect(avatar.locator('..')).toHaveCSS('overflow', 'visible')
  await page.getByRole('switch', { name: 'Pulse' }).click()
  await expect(preview.locator('.k-status-dot')).toHaveCSS('animation-name', 'k-dot-pulse')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(preview.locator('.k-status-dot')).toHaveCSS('animation-name', 'none')
  await page.getByLabel('Image URL').fill('data:image/png,broken')
  await expect(preview.getByText('AK')).toBeVisible()
})

test('search finds exported parts and the list action stays independent', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/#button')
  const search = page.getByRole('textbox', { name: 'Search components' })
  await search.fill('ListItem')
  await expect(
    page
      .getByRole('navigation', { name: 'Components' })
      .getByRole('link', { name: 'List', exact: true }),
  ).toBeVisible()
  await search.press('Enter')
  await page.getByLabel('Item interaction').selectOption('button')
  await page.getByLabel('Trailing content').selectOption('button')
  const preview = page.getByTestId('preview')
  await preview.getByRole('button', { name: 'Save' }).click()
  await expect(preview.getByRole('status')).toHaveText('Saved item')
  await preview.getByRole('button', { name: /Design system/ }).press('Enter')
  await expect(preview.getByRole('status')).toHaveText('Opened item')
  await page.getByText('API reference', { exact: true }).click()
  await expect(page.locator('.prop-reference')).toContainText('ListItemProps.onClick')
  await expect(page.locator('.prop-reference')).toContainText('Demo · Item interaction')
})
test('file controls demonstrate rejection, initial files and controlled changes', async ({
  page,
}) => {
  await page.goto('/#file-picker')
  for (const name of ['Controlled selection', 'Start with a sample file', 'Reject empty files'])
    await page.getByRole('switch', { name }).click()
  const preview = page.getByTestId('preview')
  await expect(preview.getByTitle('example.txt')).toBeVisible()
  await preview.locator('input[type=file]').setInputFiles([
    { name: 'blank.txt', mimeType: 'text/plain', buffer: Buffer.alloc(0) },
    { name: 'good.txt', mimeType: 'text/plain', buffer: Buffer.from('sample') },
  ])
  await expect(preview.getByRole('alert')).toContainText('Empty file')
  await expect(preview.getByRole('status')).toContainText('2 selected')
  await preview.getByRole('button', { name: 'Clear files' }).click()
  await expect(preview.getByRole('status')).toContainText('0 selected')
})
test('standalone status, description placeholders, media and deduplication', async ({ page }) => {
  const preview = page.getByTestId('preview')
  await page.goto('/#status-dot')
  await page.getByRole('switch', { name: 'Dot only' }).click()
  await expect(preview.getByRole('img', { name: 'Available' })).toBeVisible()
  await page.goto('/#description-list')
  await page.getByLabel('Item value').fill('')
  await page.getByRole('switch', { name: 'Override placeholder' }).click()
  await expect(preview).toContainText('Not provided')
  await page.goto('/#empty')
  await page.getByRole('switch', { name: 'Show illustration' }).click()
  await expect(preview.locator('svg[viewBox="0 0 96 56"]')).toBeVisible()
  await page.goto('/#notification')
  await page.getByLabel('Deduplication key').fill('update')
  await page.getByRole('switch', { name: 'Custom content' }).click()
  await preview.getByRole('button', { name: 'Queue 10' }).click()
  await expect(page.locator('[data-notice]')).toHaveCount(1)
  await page.locator('[data-notice]').getByRole('button', { name: 'Dismiss', exact: true }).click()
  await expect(page.locator('[data-notice]')).toHaveCount(0)
})
