import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'komponents-local-registry',
      // A dev install must resolve sibling items from the same checkout, even before publication.
      configureServer(server) {
        server.middlewares.use(async (request, response, next) => {
          const name = request.url?.match(/^\/r\/([\w-]+\.json)(?:\?|$)/)?.[1]
          const local = server.resolvedUrls?.local[0]
          if (!name || !local) return next()
          try {
            const json = await readFile(join(server.config.publicDir, 'r', name), 'utf8')
            response.setHeader('Content-Type', 'application/json')
            response.end(json.replaceAll('https://akiyakiko.github.io/Komponents/r/', local + 'r/'))
          } catch {
            next()
          }
        })
      },
    },
  ],
})
