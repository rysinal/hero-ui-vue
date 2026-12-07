<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'

const snapPoints = ['148px', '355px']
</script>

<template>
  <Sheet :snap-points="snapPoints">
    <Sheet.Trigger><Button variant="secondary">Sequential Snap Points</Button></Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.Header><Sheet.Heading>Snap points</Sheet.Heading></Sheet.Header>
          <Sheet.Body>
            <p class="text-sm text-[color:var(--color-muted)]">A swipe can move across several detents. Full height is the end of the gesture, so it is not listed as its own snap point.</p>
          </Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
