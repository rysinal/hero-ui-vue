<script setup lang="ts">
import { ChevronDown, CodeXml } from '@lucide/vue'
import { computed, shallowRef, useId } from 'vue'
import CopyButton from './CopyButton.vue'
import type { CodeSample } from './content'
import { useDocsI18n } from './i18n'

const props = defineProps<{ samples: CodeSample[]; collapsible?: boolean }>()
const { msg } = useDocsI18n()
const chosen = shallowRef(0)
const open = shallowRef(false)
const sectionId = useId()
const sample = computed(() => props.samples[chosen.value])
</script>

<template>
  <section v-if="sample" class="code-panel" :class="{ 'is-collapsed': collapsible && !open, 'is-preview-code': collapsible }" :aria-label="msg.source">
    <div v-if="!collapsible" class="code-header">
      <div v-if="samples.length > 1" class="code-tabs" :aria-label="msg.packageManager">
        <button v-for="(option, index) in samples" :key="option.title" type="button" :aria-pressed="chosen === index" @click="chosen = index">{{ option.title }}</button>
      </div>
      <span v-else class="code-language"><CodeXml :size="15" /> {{ sample.title }}</span>
      <CopyButton :label="msg.copyCode" :value="sample.source" />
    </div>
    <div :id="sectionId" class="code-content" :inert="collapsible && !open">
      <!-- Shiki renders trusted examples from the repository at build time. -->
      <div v-if="sample.html" v-html="sample.html" />
      <pre v-else><code>{{ sample.source }}</code></pre>
    </div>
    <div v-if="collapsible" class="code-preview-actions">
      <button type="button" class="pill-button code-disclosure" :aria-controls="sectionId" :aria-expanded="open" @click="open = !open">
        {{ open ? msg.hideCode : msg.viewCode }} <ChevronDown :size="14" />
      </button>
      <CopyButton class="preview-copy" :label="msg.copyCode" :value="sample.source" />
    </div>
  </section>
</template>
