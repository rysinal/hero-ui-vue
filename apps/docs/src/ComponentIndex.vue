<script setup lang="ts">
import { ArrowUpRight, Search } from '@lucide/vue'
import { computed, shallowRef } from 'vue'
import { navigation } from './content'
import { useDocsI18n } from './i18n'

const { locale, msg, path } = useDocsI18n()
const filter = shallowRef('')
const sections = computed(() => {
  const query = filter.value.trim().toLowerCase()
  return navigation[locale.value].slice(1).map(group => ({
    ...group,
    items: group.items.filter(item => `${item.title} ${item.description}`.toLowerCase().includes(query)),
  })).filter(group => group.items.length)
})
</script>

<template>
  <main id="docs-main" class="docs-page docs-directory" tabindex="-1">
    <header class="page-heading directory-heading">
      <div>
        <h1>{{ msg.components }}</h1>
        <p>{{ msg.directoryDescription }}</p>
      </div>
      <RouterLink :to="path('/guide/installation')" class="pill-button">{{ msg.installation }} <ArrowUpRight :size="14" /></RouterLink>
    </header>
    <label class="directory-filter">
      <Search :size="17" />
      <input v-model="filter" type="search" :placeholder="msg.filter" :aria-label="msg.filter" />
    </label>
    <p v-if="!sections.length" class="search-empty" role="status">{{ msg.noComponents }}</p>
    <section v-for="section in sections" :key="section.label" class="directory-section">
      <h2>{{ section.label }}</h2>
      <div class="directory-grid">
        <RouterLink v-for="item in section.items" :key="item.path" :to="item.path" class="directory-item">
          <span>{{ item.title }}</span><ArrowUpRight :size="15" />
        </RouterLink>
      </div>
    </section>
  </main>
</template>
