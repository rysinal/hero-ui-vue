<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { Button, Toast, ToastQueue } from '@rysinal/heroui-vue'

const queue = new ToastQueue()
onBeforeUnmount(() => queue.clear())
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <Toast.Provider
      :queue="queue"
      placement="bottom"
      toast-class="rounded-xl! border border-border/80 bg-surface! shadow-lg! ring-1 ring-black/5 dark:ring-white/10"
    >
      <Toast.Content>
        <div class="flex items-center gap-2.5">
          <Toast.Indicator class="text-neutral-600! dark:text-neutral-400!" />
          <div class="flex flex-col gap-0.5">
            <Toast.Title class="text-sm font-medium text-neutral-900! dark:text-neutral-50!" />
            <Toast.Description class="text-sm text-neutral-600! dark:text-neutral-400!" />
          </div>
        </div>
      </Toast.Content>
    </Toast.Provider>
    <Button size="sm" variant="secondary" @click="queue.add({ title: 'Saved', description: 'Draft synced', variant: 'default' })">Show toast</Button>
  </div>
</template>
