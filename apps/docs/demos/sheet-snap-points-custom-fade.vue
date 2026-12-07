<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'

const snapPoints = ['150px', '300px', '450px']
</script>

<template>
  <Sheet :snap-points="snapPoints">
    <Sheet.Trigger><Button variant="secondary">Custom Fade Index</Button></Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.Header><Sheet.Heading>Backdrop fade</Sheet.Heading></Sheet.Header>
          <Sheet.Body>
            <p class="text-sm text-[color:var(--color-muted)]">The backdrop stays clear through the snap points and fades in only after the last detent, as the sheet opens to its full height.</p>
          </Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
