<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'
</script>

<template>
  <Sheet>
    <Sheet.Trigger><Button variant="secondary">Open Sheet</Button></Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content class="max-w-[420px]">
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header><Sheet.Heading>Sheet Title</Sheet.Heading></Sheet.Header>
          <Sheet.Body>
            <p class="text-sm text-[color:var(--color-muted)]">
              This is a bottom sheet built with smooth drag-to-dismiss animations. Try dragging the handle down to close, or use the close button.
            </p>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close><Button variant="secondary">Cancel</Button></Sheet.Close>
            <Sheet.Close><Button variant="secondary">Confirm</Button></Sheet.Close>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
