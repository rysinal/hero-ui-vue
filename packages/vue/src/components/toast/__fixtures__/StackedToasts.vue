<script setup lang="ts">
import { Toast, ToastQueue, createToast } from '../index'

// Four toasts with a limit of three: the last one added renders in front, the
// oldest one collapses behind the stack and must become inert/hidden.
const queue = new ToastQueue()
const toast = createToast(queue)

toast('Oldest', { timeout: 0 })
toast.success('Done', { timeout: 0 })
toast.danger('Boom', { timeout: 0 })
toast('Newest', { timeout: 0 })
</script>

<template>
  <Toast.Provider :queue="queue" :max-visible-toasts="3">
    <Toast.Indicator />
    <Toast.Content>
      <Toast.Title />
    </Toast.Content>
    <Toast.CloseButton />
  </Toast.Provider>
</template>
