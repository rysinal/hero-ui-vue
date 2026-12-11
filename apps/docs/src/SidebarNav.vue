<script setup lang="ts">
import { BookOpen, PanelsTopLeft } from '@lucide/vue'
import { onMounted, useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navigation } from './content'
import { useDocsI18n } from './i18n'

const route = useRoute()
const { locale, msg, path } = useDocsI18n()
const emit = defineEmits<{ navigate: [] }>()
const links = useTemplateRef<HTMLElement>('links')

function revealCurrent() {
  const nav = links.value
  const current = nav?.querySelector('[aria-current="page"]')
  if (!nav?.clientHeight || !current) return
  const panel = nav.getBoundingClientRect()
  const bounds = current.getBoundingClientRect()
  if (bounds.top < panel.top || bounds.bottom > panel.bottom) nav.scrollTop += bounds.top - panel.top - 72
}

onMounted(revealCurrent)
watch(() => route.path, revealCurrent, { flush: 'post' })
</script>

<template>
  <div class="sidebar-tabs" :aria-label="msg.sections">
    <RouterLink :to="path('/guide/introduction')" :data-current="route.path.startsWith(path('/guide/')) || undefined" @click="emit('navigate')"><BookOpen :size="14" /> {{ msg.guide }}</RouterLink>
    <RouterLink :to="path('/components/')" :data-current="!route.path.startsWith(path('/guide/')) || undefined" @click="emit('navigate')"><PanelsTopLeft :size="14" /> {{ msg.components }}</RouterLink>
  </div>
  <nav ref="links" class="sidebar-links" :aria-label="msg.documentation">
    <section v-for="group in navigation[locale]" :key="group.label" class="sidebar-group">
      <h2>{{ group.label }}</h2>
      <RouterLink v-for="item in group.items" :key="item.path" :to="item.path" @click="emit('navigate')">
        {{ item.title }}
      </RouterLink>
    </section>
  </nav>
</template>
