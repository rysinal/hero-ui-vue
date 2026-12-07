<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'

const snapPoints = ['148px', '355px']
</script>

<template>
  <Sheet :snap-points="snapPoints">
    <Sheet.Trigger><Button variant="secondary">Snap Points</Button></Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.Header><Sheet.Heading>Snap Points</Sheet.Heading></Sheet.Header>
          <Sheet.Body>
            <div class="flex flex-col gap-4 text-sm text-[color:var(--color-muted)]">
              <p>This sheet opens at 148px and snaps again at 355px. Dragging past the last detent reveals the full sheet, and the backdrop fades in after that point.</p>
              <p>Swipe up to reveal more content and fade the backdrop in.</p>
              <p v-for="level in 5" :key="level">More content at this level ({{ level + 1 }}).</p>
            </div>
          </Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
