import standardConfig from '@rysinal/heroui-vue-standard/eslint'
import globals from 'globals'

export default [
  ...standardConfig,
  // The shared config declares no environment globals, so every browser DOM
  // reference (window, document, HTMLElement, Event, …) was reported as
  // no-undef and papered over with per-file `/* global */` comments. Declare the
  // environments once, keyed by file type: components, demos and tests all run
  // in a browser/jsdom; Vite/Vitest config and build scripts run in Node.
  {
    files: ['**/*.{ts,tsx,vue}'],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },
  {
    files: ['**/*.config.{js,ts,mjs,cjs}', '**/scripts/**/*.{js,mjs,cjs,ts}'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  {
    // Playwright drivers are genuinely mixed: the outer file runs in Node while
    // the page.evaluate callbacks execute in the browser, so both environments'
    // globals appear in one file.
    files: ['apps/docs/scripts/**/*.{js,mjs,cjs,ts}'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },
  {
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      '**/.turbo/**',
      '**/react-source/**',
      // VitePress writes generated sources here after a build, and linting them
      // swamps the real report (597 of 811 problems came from six files).
      '**/.vitepress/cache/**',
    ],
  },
]
