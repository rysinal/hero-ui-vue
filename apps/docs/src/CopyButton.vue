<script setup lang="ts">
import { Check, Copy, Link2 } from '@lucide/vue'
import { computed, onBeforeUnmount, shallowRef } from 'vue'
import { useDocsI18n } from './i18n'

const props = defineProps<{ value?: string; label: string; link?: boolean }>()
const { msg } = useDocsI18n()
const state = shallowRef<'ready' | 'copied' | 'error'>('ready')
const labelText = computed(() => state.value === 'copied' ? msg.value.copied : state.value === 'error' ? msg.value.copyFailed : props.label)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(props.value ?? window.location.href)
    state.value = 'copied'
  } catch {
    state.value = 'error'
  }
  timer = setTimeout(() => { state.value = 'ready' }, 1600)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <button type="button" class="icon-button copy-button" :aria-label="labelText" :title="labelText" @click="copy">
    <Check v-if="state === 'copied'" :size="16" />
    <Link2 v-else-if="link" :size="16" />
    <Copy v-else :size="16" />
  </button>
</template>
