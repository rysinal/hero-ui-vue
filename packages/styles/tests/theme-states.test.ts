// @vitest-environment node

import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { build } from 'vite'
import { expect, it } from 'vitest'

it('ships interaction tokens and the alert dialog viewport fallback', async () => {
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    plugins: [tailwindcss()],
    build: {
      write: false,
      cssMinify: false,
      rollupOptions: { input: fileURLToPath(new URL('../src/styles.css', import.meta.url)) },
    },
  })
  const css = [result].flat()
    .flatMap((output) => 'output' in output ? output.output : [])
    .flatMap((file) => file.type === 'asset' && file.fileName.endsWith('.css') ? [String(file.source)] : [])
    .join('\n')

  for (const token of [
    'accent-hover', 'default-hover', 'danger-hover', 'danger-soft', 'danger-soft-hover',
    'field-hover', 'field-focus', 'field-border-hover', 'field-border-focus',
  ]) {
    expect(css).toMatch(new RegExp(`--${token}:\\s*\\S[^;]+;`))
  }

  expect(css).toMatch(/\.alert-dialog__backdrop\s*\{[^}]*height:\s*var\(--visual-viewport-height,\s*100dvh\)/)
  expect(css).toMatch(/\.alert-dialog__container\s*\{[^}]*height:\s*100%/)
  expect(css).toMatch(/box-shadow:\s*0 0 0 1000px var\(--search-field-group-bg\) inset/)
})
