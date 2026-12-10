<template>
  <div class="flex h-full max-w-xl flex-col items-center justify-center">
    <Button size="sm" variant="secondary" @click="show">Show toast</Button>
    <ToastRegion :queue="toast.getQueue()" />
  </div>
</template>

<script setup lang="ts">
import { Button, ToastQueue, createToast } from '@rysinal/heroui-vue'
import ToastRegion from './toast-region.vue'

const toast = createToast(new ToastQueue())

const show = () => {
  toast('You have been invited to join a team', {
    action: { label: 'Dismiss' },
    description: 'Bob sent you an invitation to join HeroUI team',
  })
}
</script>
