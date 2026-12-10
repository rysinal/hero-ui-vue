<template>
  <div class="flex flex-wrap gap-4">
    <AlertDialog v-for="placement in placements" :key="placement">
      <Button variant="secondary">{{ label(placement) }}</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container :placement="placement">
          <AlertDialog.Dialog class="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="accent" />
              <AlertDialog.Heading>
                {{ placement === 'auto' ? 'Auto Placement' : `${label(placement)} Position` }}
              </AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p v-if="placement === 'auto'">
                Automatically positions at the bottom on mobile and center on desktop for optimal
                user experience.
              </p>
              <p v-else>
                This dialog is positioned at the {{ placement }} of the viewport. Critical
                confirmations are typically centered for maximum attention.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">Cancel</Button>
              <Button slot="close">Confirm</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  </div>
</template>

<script setup lang="ts">
import { AlertDialog, Button } from '@rysinal/heroui-vue'

const placements = ['auto', 'top', 'center', 'bottom'] as const
const label = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)
</script>
