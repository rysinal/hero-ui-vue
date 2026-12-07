<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { Button, Toast, ToastQueue, type ToastContentValue } from '@rysinal/heroui-vue'

const queue = new ToastQueue()
const timers = new Set<ReturnType<typeof setTimeout>>()

function addLater(content: ToastContentValue, delay: number) {
  const timer = setTimeout(() => {
    timers.delete(timer)
    queue.add(content)
  }, delay)
  timers.add(timer)
}

function showToasts() {
  queue.add({ title: 'Simple message', variant: 'default' })
  addLater({ title: 'Operation completed', variant: 'success' }, 400)
  addLater({ title: 'New update available', variant: 'accent' }, 800)
}

onBeforeUnmount(() => {
  for (const timer of timers) clearTimeout(timer)
  queue.clear()
})
</script>

<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <Toast.Provider :queue="queue" aria-label="Expanded notifications" is-expanded placement="bottom" />
    <Button size="sm" variant="secondary" @click="showToasts">Show 3 toasts</Button>
  </div>
</template>
