import { defineComponent, h } from 'vue'
import { ViteSSG } from 'vite-ssg'
import type { RouteRecordRaw } from 'vue-router'
import App from './App.vue'
import ComponentIndex from './ComponentIndex.vue'
import DocsPage from './DocsPage.vue'
import { documents } from './content'
import { locales, localizedPath, messages } from './i18n'
import './styles.css'

const docRoutes: RouteRecordRaw[] = locales.flatMap(locale => documents[locale]).filter(doc => doc.canonical !== '/components/').map(doc => ({
  path: doc.path,
  alias: `${doc.path}.html`,
  meta: { doc },
  component: async () => {
    const page = await doc.load()
    return defineComponent({ setup: () => () => h(DocsPage, { page, path: doc.path, file: doc.file }) })
  },
}))

const routes: RouteRecordRaw[] = [
  ...locales.flatMap(locale => [
    { path: localizedPath('/', locale), component: ComponentIndex, meta: { title: 'HeroUI Vue' } },
    {
      path: localizedPath('/components/', locale),
      alias: ['/components/index.html', '/components.html'].map(path => localizedPath(path, locale)),
      component: ComponentIndex,
      meta: { title: messages[locale].components },
    },
    { path: localizedPath('/404', locale), component: () => import('./NotFound.vue'), meta: { title: messages[locale].notFound } },
  ]),
  ...docRoutes,
  { path: '/:pathMatch(.*)*', component: () => import('./NotFound.vue') },
]

export const createApp = ViteSSG(App, {
  routes,
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: window.matchMedia('(min-width: 1200px)').matches ? 80 : 110 }
    return { top: 0 }
  },
})
