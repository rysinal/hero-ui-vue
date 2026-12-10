<template>
  <div class="flex max-w-md flex-col gap-8">
    <div v-for="example in examples" :key="example.title" class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">With {{ example.title }}</h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">{{ example.description }}</p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <p class="text-xs text-muted">
          Status:
          <span class="font-mono font-medium text-foreground">{{ example.isOpen.value ? 'open' : 'closed' }}</span>
        </p>
        <div class="flex gap-2">
          <Button size="sm" variant="secondary" @click="example.open">Open Dialog</Button>
          <Button size="sm" variant="tertiary" @click="example.toggle">Toggle</Button>
        </div>
      </div>
      <AlertDialog :is-open="example.isOpen.value" @open-change="example.setOpen">
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog class="sm:max-w-[400px]">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon :status="example.status" />
                <AlertDialog.Heading>Controlled with {{ example.title }}</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body><p>{{ example.body }}</p></AlertDialog.Body>
              <AlertDialog.Footer>
                <Button slot="close" variant="tertiary">Cancel</Button>
                <Button slot="close">Confirm</Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { AlertDialog, Button, useOverlayState } from '@rysinal/heroui-vue'

const isOpen = ref(false)
const overlay = useOverlayState()
const examples = [
  {
    title: 'ref()',
    description: 'Control the alert dialog using a Vue ref for simple state management.',
    body: 'Pass isOpen and open-change to manage the alert dialog externally.',
    status: 'accent',
    isOpen,
    open: () => { isOpen.value = true },
    toggle: () => { isOpen.value = !isOpen.value },
    setOpen: (open: boolean) => { isOpen.value = open },
  },
  {
    title: 'useOverlayState()',
    description: 'Use useOverlayState for convenient methods like open(), close(), and toggle().',
    body: 'The useOverlayState composable keeps the dialog state and its actions together.',
    status: 'success',
    isOpen: overlay.isOpen,
    open: overlay.open,
    toggle: overlay.toggle,
    setOpen: overlay.setOpen,
  },
] as const
</script>
