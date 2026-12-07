<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'
</script>

<template>
  <Sheet>
    <Sheet.Trigger><Button variant="secondary">Terms &amp; Conditions</Button></Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content class="max-w-[420px]">
        <Sheet.Dialog class="max-h-[95dvh]!">
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header><Sheet.Heading>Terms &amp; Conditions</Sheet.Heading></Sheet.Header>
          <Sheet.Body>
            <p v-for="index in 20" :key="index" class="mb-3 text-sm text-[color:var(--color-muted)]">
              Paragraph {{ index }}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam. Donec nec vestibulum libero.
            </p>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close><Button variant="secondary">Decline</Button></Sheet.Close>
            <Sheet.Close><Button variant="secondary">Accept</Button></Sheet.Close>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
