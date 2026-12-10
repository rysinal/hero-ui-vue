<template>
  <div class="flex h-full max-w-2xl flex-col items-center justify-center gap-6">
    <div class="flex w-full flex-wrap items-center justify-center gap-4">
      <Button v-for="entry in examples" :key="entry.label" size="sm" variant="secondary" @click="show(entry)">
        {{ entry.label }}
      </Button>
    </div>
    <div class="w-full space-y-2">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-medium">Closed History</h3>
        <Button v-if="history.length" size="sm" variant="tertiary" @click="history = []">Clear</Button>
      </div>
      <div class="min-h-[120px] rounded-lg border border-border bg-surface p-4">
        <p v-if="!history.length" class="text-sm text-muted">No toasts closed yet. Try closing one above!</p>
        <ul v-else class="flex flex-col gap-2 text-sm">
          <li v-for="entry in history" :key="entry.id" class="rounded-md border border-border bg-default px-3 py-2">
            <span class="font-medium">{{ entry.message }}</span>
            <span class="ms-2 text-xs text-muted">({{ entry.time }})</span>
          </li>
        </ul>
      </div>
    </div>
    <ToastRegion :queue="toast.getQueue()" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, ToastQueue, createToast, type ToastOptions } from '@rysinal/heroui-vue'
import ToastRegion from './toast-region.vue'

const toast = createToast(new ToastQueue())
const history = ref<Array<{ id: number; message: string; time: string }>>([])
let nextId = 0
const examples: Array<{ label: string; title: string; detail: string; options?: ToastOptions }> = [
  { detail: 'closed after 3 seconds', label: 'Custom timeout (3s)', options: { timeout: 3000 }, title: 'File saved' },
  { detail: 'closed after 10 seconds', label: 'Custom timeout (10s)', options: { timeout: 10_000 }, title: 'Changes saved' },
  { detail: 'closed after default timeout', label: 'With onClose callback', options: { variant: 'success' }, title: 'Event created' },
  { detail: 'manually closed', label: 'Persistent toast', options: { description: 'This toast will stay until dismissed', timeout: 0 }, title: 'Important notification' },
]

const addToHistory = (message: string) => {
  history.value = [{ id: ++nextId, message, time: new Date().toLocaleTimeString() }, ...history.value].slice(0, 5)
}

const show = (entry: typeof examples[number]) => toast(entry.title, {
  ...entry.options,
  onClose: () => addToHistory(`${entry.title} (${entry.detail})`),
})
</script>
