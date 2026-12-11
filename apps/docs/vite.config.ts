import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { docsMarkdown } from './scripts/docs-markdown'

export default defineConfig({
  plugins: [docsMarkdown(), vue(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@rysinal\/heroui-vue$/, replacement: fileURLToPath(new URL('../../packages/vue/src/index.ts', import.meta.url)) },
      { find: /^@rysinal\/heroui-vue-styles$/, replacement: fileURLToPath(new URL('../../packages/styles/src/index.ts', import.meta.url)) },
    ],
  },
  build: {
    // Retain the output directory configured in Cloudflare Pages.
    outDir: '.vitepress/dist',
  },
  ssgOptions: {
    dirStyle: 'flat',
    concurrency: 4,
    includedRoutes: (paths: string[]) => paths.filter(path => !path.includes(':')),
  },
})
