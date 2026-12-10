import { defineConfig, postcssIsolateStyles } from 'vitepress'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { containerPreview, componentPreview } from '@vitepress-demo-preview/plugin'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const gettingStartedSidebar = {
  text: 'Getting Started',
  items: [
    { text: 'Introduction', link: '/guide/introduction' },
    { text: 'Installation', link: '/guide/installation' },
    { text: 'Quick Start', link: '/guide/quick-start' }
  ]
}

const componentSidebar = [
  {
    text: 'Components',
    items: [
      { text: 'Overview', link: '/components/' },
      { text: 'Accordion', link: '/components/accordion' },
      { text: 'Alert', link: '/components/alert' },
      { text: 'AlertDialog', link: '/components/alert-dialog' },
      { text: 'Autocomplete', link: '/components/autocomplete' },
      { text: 'Avatar', link: '/components/avatar' },
      { text: 'AvatarGroup', link: '/components/avatar-group' },
      { text: 'Badge', link: '/components/badge' },
      { text: 'Breadcrumbs', link: '/components/breadcrumbs' },
      { text: 'Card', link: '/components/card' },
      { text: 'Chip', link: '/components/chip' },
      { text: 'Disclosure', link: '/components/disclosure' },
      { text: 'Disclosure Group', link: '/components/disclosure-group' },
      { text: 'Dropdown', link: '/components/dropdown' },
      { text: 'Menu', link: '/components/menu' },
      { text: 'Empty State', link: '/components/empty-state' },
      { text: 'Skeleton', link: '/components/skeleton' },
      { text: 'Surface', link: '/components/surface' },
      { text: 'Tag', link: '/components/tag' },
      { text: 'Tag Group', link: '/components/tag-group' },
      { text: 'Table', link: '/components/table' },
      { text: 'Tabs', link: '/components/tabs' }
    ]
  },
  {
    text: 'Forms',
    items: [
      { text: 'Button', link: '/components/button' },
      { text: 'Button Group', link: '/components/button-group' },
      { text: 'Checkbox', link: '/components/checkbox' },
      { text: 'Checkbox Group', link: '/components/checkbox-group' },
      { text: 'Fieldset', link: '/components/fieldset' },
      { text: 'Form', link: '/components/form' },
      { text: 'Input', link: '/components/input' },
      { text: 'Input Group', link: '/components/input-group' },
      { text: 'Input OTP', link: '/components/input-otp' },
      { text: 'Number Field', link: '/components/number-field' },
      { text: 'Radio', link: '/components/radio' },
      { text: 'Radio Group', link: '/components/radio-group' },
      { text: 'Search Field', link: '/components/search-field' },
      { text: 'Select', link: '/components/select' },
      { text: 'Switch', link: '/components/switch' },
      { text: 'Switch Group', link: '/components/switch-group' },
      { text: 'TextField', link: '/components/textfield' },
      { text: 'Textarea', link: '/components/textarea' }
    ]
  },
  {
    text: 'Form Elements',
    items: [
      { text: 'ColorArea', link: '/components/color-area' },
      { text: 'ColorField', link: '/components/color-field' },
      { text: 'ColorPicker', link: '/components/color-picker' },
      { text: 'ColorSlider', link: '/components/color-slider' },
      { text: 'ColorSwatch', link: '/components/color-swatch' },
      { text: 'ColorSwatchPicker', link: '/components/color-swatch-picker' },
      { text: 'ComboBox', link: '/components/combo-box' },
      { text: 'Description', link: '/components/description' },
      { text: 'Error Message', link: '/components/error-message' },
      { text: 'Field Error', link: '/components/field-error' },
      { text: 'Label', link: '/components/label' }
    ]
  },
  {
    text: 'Date and Time',
    items: [
      { text: 'Calendar', link: '/components/calendar' },
      { text: 'DateField', link: '/components/date-field' },
      { text: 'DatePicker', link: '/components/date-picker' },
      { text: 'DateRangePicker', link: '/components/date-range-picker' },
      { text: 'RangeCalendar', link: '/components/range-calendar' },
      { text: 'TimeField', link: '/components/time-field' }
    ]
  },
  {
    text: 'General',
    items: [
      { text: 'Close Button', link: '/components/close-button' },
      { text: 'Header', link: '/components/header' },
      { text: 'Kbd', link: '/components/kbd' },
      { text: 'Link', link: '/components/link' },
      { text: 'List Box', link: '/components/list-box' },
      { text: 'Meter', link: '/components/meter' },
      { text: 'Modal', link: '/components/modal' },
      { text: 'Drawer', link: '/components/drawer' },
      { text: 'Pagination', link: '/components/pagination' },
      { text: 'Popover', link: '/components/popover' },
      { text: 'Sheet', link: '/components/sheet' },
      { text: 'Progress Bar', link: '/components/progress-bar' },
      { text: 'Progress Circle', link: '/components/progress-circle' },
      { text: 'Scroll Shadow', link: '/components/scroll-shadow' },
      { text: 'Separator', link: '/components/separator' },
      { text: 'Slider', link: '/components/slider' },
      { text: 'Spinner', link: '/components/spinner' },
      { text: 'Text', link: '/components/text' },
      { text: 'Toast', link: '/components/toast' },
      { text: 'Toggle Button', link: '/components/toggle-button' },
      { text: 'Toggle Button Group', link: '/components/toggle-button-group' },
      { text: 'Toolbar', link: '/components/toolbar' },
      { text: 'Tooltip', link: '/components/tooltip' },
      { text: 'Typography', link: '/components/typography' }
    ]
  }
]

const docsSidebar = [gettingStartedSidebar, ...componentSidebar]

export default defineConfig({
  title: 'HeroUI Vue',
  description: 'A modern Vue 3 UI component library built with Tailwind CSS. Docs: https://hero-ui-vue.pages.dev',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#3b82f6' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'HeroUI Vue - Modern Vue 3 UI Components' }],
    ['meta', { property: 'og:description', content: 'A beautiful, accessible component library built with Tailwind CSS and Vue 3 Composition API' }],
  ],

  markdown: {
    config(md) {
      md.use(containerPreview)
      md.use(componentPreview)

      // The preview container leaves each demo's injected block component
      // wrapped in a markdown paragraph: `<p><demo-preview><section>…`. A
      // paragraph cannot contain a section, so the browser unwraps it before Vue
      // hydrates and the live DOM no longer matches the SSR vnode tree — this
      // alone mismatched all 76 component pages. Drop the paragraph around the
      // `demo-preview=` marker; the inline rule still renders the block itself.
      const isPreviewBody = (content: string | undefined) =>
        !!content && /^demo-preview=/.test(content.trim())

      const defaultParagraphOpen = md.renderer.rules.paragraph_open
      const defaultParagraphClose = md.renderer.rules.paragraph_close
      md.renderer.rules.paragraph_open = (tokens, idx, options, env, self) => {
        if (isPreviewBody(tokens[idx + 1]?.content)) return ''
        return defaultParagraphOpen
          ? defaultParagraphOpen(tokens, idx, options, env, self)
          : self.renderToken(tokens, idx, options)
      }
      md.renderer.rules.paragraph_close = (tokens, idx, options, env, self) => {
        if (isPreviewBody(tokens[idx - 1]?.content)) return ''
        return defaultParagraphClose
          ? defaultParagraphClose(tokens, idx, options, env, self)
          : self.renderToken(tokens, idx, options)
      }
    }
  },

  themeConfig: {
    nav: [
      { text: 'Getting Started', link: '/guide/quick-start', activeMatch: '^/guide/' },
      { text: 'Components', link: '/components/' },
      { text: 'GitHub', link: 'https://github.com/rysinal/hero-ui-vue' }
    ],

    sidebar: {
      '/guide/': docsSidebar,
      '/components/': docsSidebar
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/rysinal/hero-ui-vue' }
    ],

    search: {
      provider: 'local'
    },

    editLink: {
      pattern: 'https://github.com/rysinal/hero-ui-vue/edit/develop/apps/docs/:path',
      text: 'Edit this page on GitHub'
    },

    footer: {
      message: 'Released under the Apache-2.0 License.',
      copyright: 'Copyright © 2024-present HeroUI Vue'
    }
  },

  vite: {
    plugins: [tailwindcss()],
    css: {
      postcss: {
        plugins: [postcssIsolateStyles({
          includeFiles: [/theme-default\/styles\/(?:base|components\/vp-doc)\.css$/],
          // Portalled overlays are outside the demo wrapper but retain HeroUI data slots.
          prefix: ':not(:where(.vp-raw, .vp-raw *, .vitepress-demo-preview-preview, .vitepress-demo-preview-preview *, [data-slot], [data-slot] *))',
        })],
      },
    },
    server: {
      port: 5173,
      strictPort: true
    },
    resolve: {
      alias: [
        {
          find: '@rysinal/heroui-vue',
          replacement: path.resolve(__dirname, '../../../packages/vue/src')
        },
        {
          find: '@rysinal/heroui-vue-styles',
          replacement: path.resolve(__dirname, '../../../packages/styles/src')
        },
        {
          find: '@rysinal/heroui-vue-styles',
          replacement: path.resolve(__dirname, '../../../packages/styles/src')
        }
      ],
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
    }
  }
})
