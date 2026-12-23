import { test, expect } from '@playwright/test'

test.use({
  isMobile: true,
  hasTouch: true,
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
})

test('mobile gallery handles fine zoom, touch and rotation', async ({ page, browserName }) => {
  await page.route('https://**/*', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"/>',
    }),
  )
  await page.goto('/#image-preview')
  await page.getByTestId('preview').getByRole('img').tap()
  const dialog = page.getByRole('dialog')
  const photo = dialog.getByRole('img')
  await expect(photo).toBeVisible()
  await photo.dispatchEvent('wheel', { deltaY: -8, clientX: 195, clientY: 422 })
  await expect(dialog).toContainText('102%')
  await dialog.getByLabel('Reset zoom').tap()
  await expect(dialog).toContainText('100%')
  if (browserName === 'chromium') {
    const session = await page.context().newCDPSession(page)
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [
        { x: 145, y: 422 },
        { x: 245, y: 422 },
      ],
    })
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [
        { x: 95, y: 422 },
        { x: 295, y: 422 },
      ],
    })
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await expect(dialog).toContainText('200%')
  } else {
    await dialog.getByLabel('Zoom in').tap()
    await expect(dialog).toContainText('150%')
  }
  await page.setViewportSize({ width: 844, height: 390 })
  await expect.poll(() => dialog.boundingBox()).toEqual({ x: 0, y: 0, width: 844, height: 390 })
  await dialog.getByLabel('Next').tap()
  await expect(dialog).toContainText('100%')
  await dialog.getByLabel('Close', { exact: true }).tap()
  await expect(dialog).toBeHidden()
})

test('inline player uses the native video fullscreen fallback', async ({ page }) => {
  await page.route('https://**/*', (route) => route.abort())
  await page.addInitScript(() => {
    Object.defineProperty(document, 'fullscreenEnabled', { value: false })
    let active = false
    Object.defineProperties(HTMLVideoElement.prototype, {
      webkitDisplayingFullscreen: { get: () => active },
      webkitEnterFullscreen: {
        value: function (this: HTMLVideoElement) {
          active = true
          this.dispatchEvent(new Event('webkitbeginfullscreen'))
        },
      },
      webkitExitFullscreen: {
        value: function (this: HTMLVideoElement) {
          active = false
          this.dispatchEvent(new Event('webkitendfullscreen'))
        },
      },
    })
  })
  await page.goto('/#video-player')
  const player = page.getByTestId('preview')
  await expect(player.locator('video')).toHaveJSProperty('playsInline', true)
  await player.getByRole('button', { name: 'Fullscreen', exact: true }).tap()
  await player.getByRole('button', { name: 'Exit fullscreen' }).tap()
  await expect(player.getByRole('button', { name: 'Fullscreen', exact: true })).toBeVisible()
})
