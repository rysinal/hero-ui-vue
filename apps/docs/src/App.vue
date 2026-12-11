<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { CodeXml, Languages, Menu, Moon, Search, Sun, X } from '@lucide/vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import DocsSearch from './DocsSearch.vue'
import SidebarNav from './SidebarNav.vue'
import { sourceRoot, type DocLink } from './content'
import { localizedPath, useDocsI18n } from './i18n'
import packageInfo from '../../../packages/vue/package.json'

const route = useRoute()
const { locale, msg, path } = useDocsI18n()
const search = useTemplateRef('search')
const menu = useTemplateRef<HTMLDialogElement>('navigation')
const theme = shallowRef<'light' | 'dark'>('light')
const title = computed(() => (route.meta.doc as DocLink | undefined)?.title ?? String(route.meta.title ?? 'HeroUI Vue'))
const targetLocale = computed(() => locale.value === 'en' ? 'zh' : 'en')
const languageLink = computed(() => ({ path: localizedPath(route.path, targetLocale.value), query: route.query, hash: route.hash }))
const languageLabel = computed(() => targetLocale.value === 'zh' ? '切换至中文' : 'Switch to English')
const themeLabel = computed(() => theme.value === 'light' ? msg.value.dark : msg.value.light)
useHead(() => ({
  htmlAttrs: { lang: locale.value === 'zh' ? 'zh-CN' : 'en' },
  title: title.value === 'HeroUI Vue' ? title.value : `${title.value} | HeroUI Vue`,
  meta: [{ name: 'description', content: (route.meta.doc as DocLink | undefined)?.description || msg.value.siteSummary }],
}))

function changeTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme.value
  try { localStorage.setItem('heroui-docs-theme', theme.value) } catch { /* Storage can be unavailable in private embeds. */ }
}

function openSearch(event: KeyboardEvent) {
  if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return
  event.preventDefault()
  search.value?.open()
}

onMounted(() => {
  theme.value = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  window.addEventListener('keydown', openSearch)
})
onBeforeUnmount(() => window.removeEventListener('keydown', openSearch))
watch(() => route.path, () => menu.value?.close())
</script>

<template>
  <a class="skip-link" href="#docs-main">{{ msg.skip }}</a>
  <header class="docs-header">
    <RouterLink :to="path('/')" class="docs-brand" :aria-label="msg.home">
      <img alt="" src="/favicon.svg" width="26" height="26" />
      <span>HeroUI <span class="brand-vue">Vue</span></span>
    </RouterLink>
    <span class="docs-version">v{{ packageInfo.version }}</span>
    <nav class="docs-actions" :aria-label="msg.actions">
      <button type="button" class="icon-button" :title="msg.search" :aria-label="msg.search" aria-keyshortcuts="Meta+K Control+K" @click="search?.open()">
        <Search :size="17" />
      </button>
      <a class="icon-button repo-link" :href="sourceRoot" :title="msg.github" :aria-label="msg.github"><CodeXml :size="17" /></a>
      <RouterLink :to="languageLink" class="pill-button language-switch" :title="languageLabel" :aria-label="languageLabel" :hreflang="targetLocale === 'zh' ? 'zh-CN' : 'en'">
        <Languages :size="15" /> <span :lang="targetLocale === 'zh' ? 'zh-CN' : 'en'">{{ targetLocale === 'zh' ? '中文' : 'EN' }}</span>
      </RouterLink>
      <button type="button" class="icon-button" :title="themeLabel" :aria-label="themeLabel" @click="changeTheme">
        <Sun v-if="theme === 'light'" :size="17" /><Moon v-else :size="17" />
      </button>
      <button type="button" class="icon-button mobile-menu-toggle" :title="msg.openNavigation" :aria-label="msg.openNavigation" @click="menu?.showModal()">
        <Menu :size="19" />
      </button>
    </nav>
  </header>

  <div class="docs-shell">
    <aside class="docs-sidebar" :aria-label="msg.sidebar">
      <SidebarNav />
    </aside>
    <RouterView :key="route.path" />
  </div>

  <dialog ref="navigation" class="site-dialog mobile-sidebar" :aria-label="msg.documentation" @click.self="menu?.close()">
    <div class="mobile-sidebar-content">
      <div class="mobile-sidebar-heading">
        <span>{{ msg.documentation }}</span>
        <button type="button" class="icon-button" :aria-label="msg.closeNavigation" :title="msg.closeNavigation" autofocus @click="menu?.close()"><X :size="18" /></button>
      </div>
      <SidebarNav @navigate="menu?.close()" />
    </div>
  </dialog>
  <DocsSearch ref="search" />
</template>
