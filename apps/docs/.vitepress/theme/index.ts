import DefaultTheme from 'vitepress/theme'
import { useData, type Theme } from 'vitepress'
import { h, watchEffect } from 'vue'
import './custom.css'
import './styles.css'
import DemoPreview from './DemoPreview.vue'
import '@vitepress-demo-preview/component/dist/style.css'

export default {
  extends: DefaultTheme,
  Layout: {
    setup() {
      const { isDark } = useData()
      if (typeof document !== 'undefined') {
        watchEffect(() => {
          document.documentElement.dataset.theme = isDark.value ? 'dark' : 'light'
        })
      }

      return () => h(DefaultTheme.Layout)
    },
  },
  enhanceApp({ app }) {
    app.component('demo-preview', DemoPreview)
  }
} satisfies Theme
