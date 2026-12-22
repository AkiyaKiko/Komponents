import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  css: {
    postcss: {
      plugins: [
        {
          postcssPlugin: 'komponents-utilities',
          Once(root) {
            // Keep names like .grid local without increasing specificity or breaking cn().
            root.walkAtRules('layer', (layer) => {
              if (layer.params !== 'utilities') return
              layer.walkRules((rule) => {
                rule.selectors = rule.selectors.map((selector) =>
                  selector.startsWith('.') ? ':where(.komponents)' + selector : selector,
                )
              })
            })
          },
        },
      ],
    },
  },
  build: {
    lib: {
      entry: 'src/build.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'styles',
    },
    rolldownOptions: {
      external: [
        /^react(?:-dom)?(?:\/|$)/,
        'class-variance-authority',
        'clsx',
        'tailwind-merge',
        'radix-ui',
        'lucide-react',
      ],
    },
  },
})
