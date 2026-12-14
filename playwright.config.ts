import { existsSync } from 'node:fs'
import { chromium, defineConfig } from '@playwright/test'

const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
const useEdge =
  process.platform === 'win32' && !executablePath && !existsSync(chromium.executablePath())

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    channel: useEdge ? 'msedge' : undefined,
    launchOptions: { executablePath },
  },
  webServer: {
    command:
      'pnpm exec turbo run build --filter=@komponents/playground && pnpm --filter @komponents/playground preview --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    timeout: 120000,
  },
})
