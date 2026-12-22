import { expect, test } from '@playwright/test'

// Exercise the real media timeline without relying on the public CDN in CI.
// A silent 16-second PCM track is generated in memory and never shipped.
test.beforeEach(async ({ page }) => {
  const samples = 16000 * 16
  const wav = Buffer.alloc(44 + samples, 128)
  wav.write('RIFF', 0)
  wav.writeUInt32LE(samples + 36, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(16000, 24)
  wav.writeUInt32LE(16000, 28)
  wav.writeUInt16LE(1, 32)
  wav.writeUInt16LE(8, 34)
  wav.write('data', 36)
  wav.writeUInt32LE(samples, 40)
  await page.route('https://cdn.plyr.io/**', (route) => {
    const url = route.request().url()
    const headers = { 'access-control-allow-origin': '*' }
    if (url.endsWith('.vtt'))
      return route.fulfill({
        headers,
        contentType: 'text/vtt',
        body: 'WEBVTT\n\n00:00:00.000 --> 00:00:16.000\nTest\n',
      })
    if (url.endsWith('.jpg'))
      return route.fulfill({
        headers,
        contentType: 'image/svg+xml',
        body: '<svg xmlns="http://www.w3.org/2000/svg"/>',
      })
    const range = route
      .request()
      .headers()
      .range?.match(/^bytes=(\d+)-(\d*)$/)
    const from = Number(range?.[1] || 0)
    const to = Math.min(Number(range?.[2] || wav.length - 1), wav.length - 1)
    return route.fulfill({
      status: range ? 206 : 200,
      headers: {
        ...headers,
        'accept-ranges': 'bytes',
        ...(range && { 'content-range': 'bytes ' + from + '-' + to + '/' + wav.length }),
      },
      contentType: 'audio/wav',
      body: wav.subarray(from, to + 1),
    })
  })
})

test('video playback, shortcuts, speed, captions and quality share one timeline', async ({
  page,
}) => {
  await page.goto('/#video-player')
  const player = page
    .getByTestId('preview')
    .getByRole('region', { name: 'View From a Blue Moon · Trailer' })
  const video = player.locator('video')
  await expect(player.getByRole('slider', { name: 'Seek' })).toBeEnabled()
  await player.getByRole('button', { name: 'Play', exact: true }).click()
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0)
  await player.getByRole('button', { name: 'Pause' }).click()
  await player.press('ArrowRight')
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThanOrEqual(5)
  await player.press('m')
  await expect(video).toHaveJSProperty('muted', true)
  await player.press('c')
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.textTracks[0]?.mode))
    .toBe('showing')
  const settings = player.getByRole('button', { name: 'Playback settings' })
  await settings.click()
  await player.getByRole('combobox', { name: 'Speed' }).selectOption('1.5')
  await expect(video).toHaveJSProperty('playbackRate', 1.5)
  const before = await video.evaluate((v: HTMLVideoElement) => v.currentTime)
  await player.getByRole('combobox', { name: 'Quality' }).selectOption({ label: '720p' })
  await expect(video).toHaveAttribute('src', /720p\.mp4$/)
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState)).toBeGreaterThan(0)
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeCloseTo(before, 1)
  await expect(video).toHaveJSProperty('playbackRate', 1.5)
  await expect(video).toHaveJSProperty('paused', true)
  await page.keyboard.press('Escape')
  await expect(settings).toBeFocused()
  await player.press('Home')
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBe(0)
  await player.press('k')
  await expect(video).toHaveJSProperty('paused', false)
  await player.press('k')
  if (await video.evaluate(() => document.fullscreenEnabled)) {
    await player.getByRole('button', { name: 'Fullscreen', exact: true }).click()
    await expect.poll(() => player.evaluate((el) => document.fullscreenElement === el)).toBe(true)
    await player.press('f')
    await expect.poll(() => player.evaluate(() => !!document.fullscreenElement)).toBe(false)
  }
})

test('responsive video controls, gestures and native playback fallback', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 })
  await page.goto('/#video-player')
  const player = page.locator('.k-video')
  const video = player.locator('video')
  await expect(player.getByRole('slider', { name: 'Seek' })).toBeEnabled()
  await expect(player.getByRole('button', { name: 'Playback settings' })).toBeVisible()
  expect(await player.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  const surface = player.locator('.k-vp-surface')
  const session = await page.context().newCDPSession(page)
  const swipe = async (x: number, y: number, dx: number, dy: number) => {
    const b = (await surface.boundingBox())!
    const point = { x: b.x + b.width * x, y: b.y + b.height * y }
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] })
    if (dx || dy)
      await session.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ x: point.x + b.width * dx, y: point.y + b.height * dy }],
      })
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }
  await swipe(0.1, 0.3, 0.4, 0)
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(5)
  await swipe(0.9, 0.5, 0, -0.2)
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.volume)).toBeGreaterThan(0.7)
  await swipe(0.1, 0.45, 0, 0.2)
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.style.filter))
    .toContain('brightness')
  await swipe(0.1, 0.3, 0, 0)
  await swipe(0.1, 0.3, 0, 0)
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeLessThan(3)
  await player.getByRole('button', { name: 'Playback settings' }).click()
  await expect(player.getByRole('slider', { name: 'Volume' })).toBeVisible()
  await player.getByRole('button', { name: 'Close settings' }).click()
  const props = page.getByRole('region', { name: 'Properties' })
  await props.getByLabel('Control layout', { exact: true }).selectOption('dock')
  await expect(player).toHaveAttribute('data-controls', 'dock')
  await props.getByLabel('Control layout', { exact: true }).selectOption('native')
  await expect(video).toHaveJSProperty('controls', true)
  await expect(player.getByRole('button', { name: 'Playback settings' })).toHaveCount(0)
  await expect(page.getByRole('region', { name: 'Usage' })).toContainText('controls={"native"}')
})
