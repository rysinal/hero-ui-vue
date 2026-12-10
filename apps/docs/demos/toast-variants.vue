<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <div class="flex w-full flex-wrap items-center justify-center gap-4">
      <Button
        v-for="entry in entries"
        :key="entry.variant"
        size="sm"
        variant="tertiary"
        @click="show(entry)"
      >
        {{ entry.label }}
      </Button>
    </div>
    <ToastRegion :queue="toast.getQueue()" />
  </div>
</template>

<script setup lang="ts">
import { Button, ToastQueue, createToast, type ToastVariant } from '@rysinal/heroui-vue'
import ToastRegion from './toast-region.vue'

const toast = createToast(new ToastQueue())
const entries: Array<{ label: string; variant: ToastVariant; title: string; description: string; action: string }> = [
  { action: 'Dismiss', description: 'Bob sent you an invitation to join HeroUI team', label: 'Default toast', title: 'You have been invited to join a team', variant: 'default' },
  { action: 'Upgrade', description: 'Get a paid plan for more credits', label: 'Accent toast', title: 'You have 2 credits left', variant: 'accent' },
  { action: 'Billing', description: 'You can continue using HeroUI Chat', label: 'Success toast', title: 'You have upgraded your plan', variant: 'success' },
  { action: 'Upgrade', description: 'Upgrade to a paid plan to continue', label: 'Warning toast', title: 'You have no credits left', variant: 'warning' },
  { action: 'Remove', description: 'Remove files to release space. Adding more text to demonstrate longer content display', label: 'Danger toast', title: 'Storage is full', variant: 'danger' },
]

const show = (entry: (typeof entries)[number]) => {
  toast(entry.title, {
    action: { label: entry.action },
    description: entry.description,
    variant: entry.variant,
  })
}
</script>
