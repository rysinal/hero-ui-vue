<script setup lang="ts">
import { ChevronDown, FileCode } from '@lucide/vue'
import { computed, onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'
import type { Heading } from './content'
import { useDocsI18n } from './i18n'

const props = defineProps<{ headings: Heading[]; source: string }>()
const { msg } = useDocsI18n()
const active = shallowRef(props.headings[0]?.id)
const details = useTemplateRef<HTMLDetailsElement>('mobile')
const title = computed(() => props.headings.find(heading => heading.id === active.value)?.title ?? msg.value.outline)
let frame = 0

function track() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    const last = props.headings.findLast(heading => (document.getElementById(heading.id)?.getBoundingClientRect().top ?? Infinity) <= 128)
    active.value = last?.id ?? props.headings[0]?.id
  })
}

onMounted(() => {
  track()
  window.addEventListener('scroll', track, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', track)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <details v-if="headings.length" ref="mobile" class="mobile-outline">
    <summary><span class="outline-indicator" aria-hidden="true" />{{ title }}<ChevronDown :size="15" /></summary>
    <nav :aria-label="msg.outline">
      <RouterLink v-for="heading in headings" :key="heading.id" :to="{ hash: `#${heading.id}` }" @click="details?.removeAttribute('open')">{{ heading.title }}</RouterLink>
    </nav>
  </details>
  <aside class="page-outline" :aria-label="msg.outline">
    <nav v-if="headings.length" :aria-label="msg.outline">
      <h2>{{ msg.outline }}</h2>
      <RouterLink v-for="heading in headings" :key="heading.id" :to="{ hash: `#${heading.id}` }" :data-active="heading.id === active || undefined" :data-depth="heading.level">
        {{ heading.title }}
      </RouterLink>
    </nav>
    <section>
      <h2>{{ msg.resources }}</h2>
      <a :href="source"><FileCode :size="14" /> {{ msg.pageSource }}</a>
    </section>
  </aside>
</template>
