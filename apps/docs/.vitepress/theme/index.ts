import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'
import './styles.css'
import DemoPreview from './DemoPreview.vue'
import '@vitepress-demo-preview/component/dist/style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('demo-preview', DemoPreview)
  }
} satisfies Theme
