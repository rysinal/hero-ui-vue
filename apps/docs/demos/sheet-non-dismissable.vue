<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'
</script>

<template>
  <Sheet :is-dismissable="false">
    <Sheet.Trigger><Button variant="secondary">Important Action</Button></Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content class="max-w-[420px]">
        <Sheet.Dialog>
          <Sheet.Header><Sheet.Heading>Confirm Action</Sheet.Heading></Sheet.Header>
          <Sheet.Body>
            <p class="text-sm text-[color:var(--color-muted)]">This sheet cannot be dismissed by clicking outside or dragging. You must use one of the buttons below.</p>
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
