import { test, expect } from '@playwright/test'

test('corner frames and button interactions respond to pointer, keyboard and reduced motion', async ({
  page,
}) => {
  await page.goto('/#button')
  const action = page.getByTestId('preview').getByRole('button')
  await page.getByLabel('Variant').selectOption('corners')
  await expect(action).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  expect(await action.evaluate((el) => getComputedStyle(el, '::before').maskSize)).toContain('11px')
  await page.getByLabel('Hover effect').selectOption('grow')
  await action.hover()
  await expect(action).toHaveCSS('scale', '1.06')
  await page.getByLabel('Click effect').selectOption('bounce')
  await action.press('Enter')
  await expect
    .poll(() =>
      action.evaluate((el) =>
        el
          .getAnimations()
          .some(
            (a) =>
              a instanceof Animation &&
              a.effect instanceof KeyframeEffect &&
              a.effect.getKeyframes().length === 5,
          ),
      ),
    )
    .toBe(true)
  await page.getByLabel('Click effect').selectOption('ripple')
  await action.click()
  const wave = action.locator('[data-k-wave]')
  await expect.poll(() => wave.evaluate((el) => el.getAnimations().length)).toBe(1)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(action).toHaveCSS('scale', 'none')
  await expect.poll(() => wave.evaluate((el) => el.getAnimations().length)).toBe(0)
  await action.click()
  expect(await wave.evaluate((el) => el.getAnimations().length)).toBe(0)
  await page.getByRole('switch', { name: 'Loading' }).click()
  await expect(action).toBeDisabled()
})

test('rich text selection actions preserve the selection, support undo and serialize HTML', async ({
  page,
}) => {
  await page.goto('/#textarea')
  const preview = page.getByTestId('preview')
  const notes = preview.getByRole('textbox', { name: 'Notes' })
  const enable = page.getByRole('switch', { name: 'Rich text' })
  await notes.fill('编辑 / notes')
  await enable.click()
  await expect(notes).toHaveAttribute('contenteditable', 'true')
  await notes.press('Control+a')
  const tools = preview.getByRole('toolbar', { name: 'Selection formatting' })
  await tools.getByRole('button', { name: 'Bold' }).click()
  await tools.getByRole('button', { name: 'Underline' }).click()
  await expect(notes.locator('strong u')).toHaveText('编辑 / notes')
  const serialized = preview.locator('textarea')
  await expect(serialized).toHaveValue(/<strong><u>编辑 \/ notes<\/u><\/strong>/)
  await page.keyboard.press('Control+z')
  await expect(notes.locator('u')).toHaveCount(0)
  await page.keyboard.press('Control+y')
  await expect(notes.locator('u')).toHaveCount(1)
  await page.keyboard.press('ArrowRight')
  await expect(tools).toHaveCount(0)
  await enable.click()
  await expect(notes).toHaveValue('编辑 / notes')
  await enable.click()
  await expect(notes.locator('strong')).toBeVisible()
  await page.getByRole('switch', { name: 'Floating toolbar' }).click()
  await notes.press('Control+a')
  await expect(tools).toHaveCount(0)
  await page.getByRole('switch', { name: 'Read only' }).click()
  await expect(notes).toHaveAttribute('contenteditable', 'false')
  await expect(preview.getByRole('toolbar')).toHaveCount(0)
})

test('rich editor uses Markdown shortcuts without intercepting slash in Playground', async ({
  page,
}) => {
  await page.goto('/#textarea')
  await page.getByRole('switch', { name: 'Rich text' }).click()
  const editor = page.getByTestId('preview').getByRole('textbox')
  await editor.click()
  await page.keyboard.type('**hello** /')
  await expect(editor.locator('strong')).toHaveText('hello')
  await expect(editor).toContainText('hello /')
  await expect(editor).toBeFocused()
  await page.getByRole('switch', { name: 'Formatting toolbar' }).click()
  await expect(page.getByRole('toolbar', { name: 'Text formatting' })).toHaveCount(0)
  await editor.press('Control+a')
  await expect(page.getByRole('toolbar', { name: 'Selection formatting' })).toBeVisible()
})

test('field shares input options and links the error, hint and label', async ({ page }) => {
  await page.goto('/#input')
  const controls = page.getByRole('region', { name: 'Properties' })
  const names = await controls.locator('label').allTextContents()
  await page.goto('/#field')
  await expect(controls.getByText('Error message')).toBeVisible()
  expect(await controls.locator('label').allTextContents()).toEqual(expect.arrayContaining(names))
  await controls.getByLabel('Label', { exact: true }).fill('Work email')
  await controls.getByLabel('Type', { exact: true }).selectOption('password')
  await controls.getByLabel('Variant').selectOption('underline')
  await controls.getByRole('button', { name: 'Large' }).click()
  const field = page.getByTestId('preview').getByLabel('Work email')
  await expect(field).toHaveAttribute('type', 'password')
  await expect(field).toHaveCSS('height', '52px')
  await expect(field).toHaveCSS('border-top-width', '0px')
  await expect(field).toHaveCSS('border-bottom-width', '1px')
  await controls.getByLabel('Error message').fill('Check input')
  await expect(field).toHaveAccessibleDescription('Check input')
  await expect(field).toHaveAttribute('aria-invalid', 'true')
  await controls.getByLabel('Error message').clear()
  await expect(field).toHaveAccessibleDescription('Used for notifications.')
  await expect(page.getByRole('region', { name: 'Usage' })).toContainText('variant="underline"')
})

test('gauge controls expose two shapes, the sweep and independent thickness', async ({ page }) => {
  await page.goto('/#progress')
  const shape = page.getByLabel('Shape')
  await expect(shape.locator('option')).toHaveCount(2)
  await shape.selectOption('gauge')
  const gauge = page.getByRole('progressbar')
  await page.getByLabel('Angle (°)').fill('90')
  await page.getByLabel('Thickness (px)').fill('18')
  await page.getByLabel('Radius (px)').fill('100')
  const svg = gauge.locator('svg')
  await expect(svg).toHaveAttribute('stroke-width', '9')
  const arc = svg.locator('[data-k-arc]')
  const [start, middle, end] = await arc.evaluate((el: SVGPathElement) =>
    [0, 0.5, 1].map((t) => el.getPointAtLength(t * el.getTotalLength()).y),
  )
  expect(start).toBeCloseTo(end!, 2)
  expect(middle).toBeLessThan(start!)
  await page.getByLabel('Value format').selectOption('fraction')
  await expect(gauge).toHaveText('65 / 100')
  await page.getByLabel('Adjust sweep').press('End')
  await expect(svg).toHaveAttribute('data-angle', '360')
  await shape.selectOption('line')
  await expect(page.getByLabel('Angle (°)')).toHaveCount(0)
})

test('floating surfaces and the tooltip arrow share theme colors', async ({ page }) => {
  await page.goto('/#progress')
  const preview = page.getByTestId('preview')
  const bubble = preview.locator('.k-slider-value')
  const primary = () =>
    preview.locator('[data-k-fill]').evaluate((el) => getComputedStyle(el).backgroundColor)
  const light = await primary()
  await expect(bubble).toHaveCSS('background-color', light)
  await page.getByRole('button', { name: 'dark theme' }).click()
  const dark = await primary()
  expect(dark).not.toBe(light)
  await expect(bubble).toHaveCSS('background-color', dark)
  await page.goto('/#slider')
  await preview.getByRole('slider').hover()
  await page.mouse.down()
  await expect(bubble).toHaveCSS('background-color', dark)
  await page.mouse.up()
  await page.goto('/#tooltip')
  await preview.getByRole('button').focus()
  await expect(page.locator('.k-popup-primary')).toHaveCSS('fill', dark)
  await expect(page.locator('div.k-scroll:has(.k-popup-primary)')).toHaveCSS(
    'background-color',
    dark,
  )
  await page.goto('/#textarea')
  await page.getByRole('switch', { name: 'Rich text' }).click()
  const editor = preview.getByRole('textbox')
  await editor.fill('Sample')
  await editor.press('Control+a')
  await expect(preview.getByRole('toolbar', { name: 'Selection formatting' })).toHaveCSS(
    'background-color',
    dark,
  )
})

test('fixed progress labels stay outside the line and at the true gauge center', async ({
  page,
}) => {
  await page.goto('/#progress')
  const control = page.getByLabel('Value position')
  const bar = page.getByRole('progressbar')
  for (const position of ['left', 'right', 'top', 'bottom']) {
    await control.selectOption(position)
    const label = (await bar.locator('span').boundingBox())!
    const track = (await bar.locator(':scope > div').boundingBox())!
    if (position === 'left') expect(label.x + label.width).toBeLessThan(track.x)
    if (position === 'right') expect(label.x).toBeGreaterThan(track.x + track.width)
    if (position === 'top') expect(label.y + label.height).toBeLessThan(track.y)
    if (position === 'bottom') expect(label.y).toBeGreaterThan(track.y + track.height)
  }
  await page.getByLabel('Shape').selectOption('gauge')
  await control.selectOption('center')
  for (const angle of [90, 180, 240, 360]) {
    await page.getByLabel('Angle (°)').fill(String(angle))
    const label = (await bar.locator('span').boundingBox())!
    const arc = (await bar.locator('svg').boundingBox())!
    expect(label.y + label.height / 2).toBeCloseTo(arc.y + arc.width / 2, 0)
  }
  await page.getByLabel('Shape').selectOption('line')
  await expect(control).toHaveValue('bubble')
})

test('dialog actions use independent Button presets in preview and source', async ({ page }) => {
  await page.goto('/#dialog')
  const group = page.getByRole('group', { name: 'Configure button' })
  await page.getByLabel('Trigger variant').selectOption('soft')
  await group.getByRole('button', { name: 'Primary' }).click()
  await page.getByLabel('Primary variant').selectOption('corners')
  await page.getByLabel('Primary icon', { exact: true }).selectOption('Heart')
  await page.getByLabel('Primary label').fill('Keep')
  await group.getByRole('button', { name: 'Secondary' }).click()
  await page.getByRole('switch', { name: 'Secondary loading' }).click()
  const usage = page.getByRole('region', { name: 'Usage' })
  await expect(usage).toContainText('DialogClose variant="corners"')
  await expect(usage).toContainText('import { Heart }')
  await expect(usage).not.toContainText('...primaryButton')
  await page.getByRole('button', { name: 'Open dialog' }).click()
  const modal = page.getByRole('dialog')
  await expect(modal.getByRole('button', { name: 'Back' })).toBeDisabled()
  const action = modal.getByRole('button', { name: 'Keep' })
  await expect(action).toHaveClass(/k-corners/)
  await expect(action.locator('svg')).toBeVisible()
  await action.click()
  await expect(modal).toHaveCount(0)
})
