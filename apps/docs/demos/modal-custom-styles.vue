<template>
  <Modal>
    <Button variant="secondary">Open</Button>
    <Modal.Backdrop class="bg-overlay/50! dark:bg-overlay/65!" variant="blur">
      <Modal.Container>
        <Modal.Dialog class="relative overflow-hidden border border-border/80 bg-surface/90! shadow-2xl! ring-1 ring-black/5 backdrop-blur-xl sm:max-w-[340px]! dark:border-border/90 dark:bg-surface/85! dark:ring-white/10">
          <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-neutral-500/8 to-transparent dark:from-neutral-400/10" />
          <div aria-hidden="true" class="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-neutral-400/40 to-transparent dark:via-neutral-500/35" />
          <Modal.CloseTrigger />
          <Modal.Header class="relative">
            <Modal.Icon class="bg-neutral-100! text-neutral-700! dark:bg-neutral-800! dark:text-neutral-200!">
              <CircleCheck :size="20" />
            </Modal.Icon>
            <Modal.Heading>Changes saved</Modal.Heading>
          </Modal.Header>
          <Modal.Body class="relative">
            <p class="text-sm text-muted">Your draft is synced across devices.</p>
          </Modal.Body>
          <Modal.Footer v-slot="{ close }"><Button full-width @click="close">Done</Button></Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>

<script setup lang="ts">
import { CircleCheck } from '@lucide/vue'
import { Button, Modal } from '@rysinal/heroui-vue'
</script>
