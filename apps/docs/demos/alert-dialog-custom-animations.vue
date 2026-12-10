<template>
  <div class="flex flex-wrap gap-4">
    <AlertDialog v-for="animation in animations" :key="animation.name">
      <Button variant="secondary">{{ animation.name }}</Button>
      <AlertDialog.Backdrop :class="animation.backdrop">
        <AlertDialog.Container :class="animation.container" class="motion-reduce:animate-none!">
          <AlertDialog.Dialog class="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="accent">
                <component :is="animation.icon" class="size-5" />
              </AlertDialog.Icon>
              <AlertDialog.Heading>{{ animation.name }} Animation</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body><p class="mt-1">{{ animation.description }}</p></AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">Close</Button>
              <Button slot="close">Try Again</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  </div>
</template>

<script setup lang="ts">
import { ArrowUpFromLine, Sparkles } from '@lucide/vue'
import { AlertDialog, Button } from '@rysinal/heroui-vue'

const animations = [
  {
    name: 'Kinematic Scale',
    icon: Sparkles,
    description: 'Physics-based elastic scaling. Simulates a high-damping spring system with fast transient response and prolonged settling time. Ideal for Alert Dialogs and Modals.',
    backdrop: 'data-[entering=true]:duration-400 data-[entering=true]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[exiting=true]:duration-200 data-[exiting=true]:ease-[cubic-bezier(0.7,0,0.84,0)]',
    container: [
      'data-[entering=true]:animate-in data-[entering=true]:fade-in-0 data-[entering=true]:zoom-in-95',
      'data-[entering=true]:duration-400 data-[entering=true]:ease-[cubic-bezier(0.16,1,0.3,1)]',
      'data-[exiting=true]:animate-out data-[exiting=true]:fade-out-0 data-[exiting=true]:zoom-out-95',
      'data-[exiting=true]:duration-200 data-[exiting=true]:ease-[cubic-bezier(0.7,0,0.84,0)]',
    ].join(' '),
  },
  {
    name: 'Fluid Slide',
    icon: ArrowUpFromLine,
    description: 'Simulates movement through a medium with fluid resistance. Eliminates mechanical linearity for a natural, grounded feel. Perfect for Bottom Sheets or Toasts.',
    backdrop: 'data-[entering=true]:duration-500 data-[entering=true]:ease-[cubic-bezier(0.25,1,0.5,1)] data-[exiting=true]:duration-200 data-[exiting=true]:ease-[cubic-bezier(0.5,0,0.75,0)]',
    container: [
      'data-[entering=true]:animate-in data-[entering=true]:fade-in-0 data-[entering=true]:slide-in-from-bottom-4',
      'data-[entering=true]:duration-500 data-[entering=true]:ease-[cubic-bezier(0.25,1,0.5,1)]',
      'data-[exiting=true]:animate-out data-[exiting=true]:fade-out-0 data-[exiting=true]:slide-out-to-bottom-2',
      'data-[exiting=true]:duration-200 data-[exiting=true]:ease-[cubic-bezier(0.5,0,0.75,0)]',
    ].join(' '),
  },
]
</script>
