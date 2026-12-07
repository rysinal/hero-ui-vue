<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'

const variants = [
  { value: 'opaque', label: 'Opaque' },
  { value: 'blur', label: 'Blur' },
  { value: 'transparent', label: 'Transparent' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Sheet v-for="variant in variants" :key="variant.value">
      <Sheet.Trigger><Button variant="secondary">{{ variant.label }}</Button></Sheet.Trigger>
      <Sheet.Backdrop :variant="variant.value">
        <Sheet.Content class="max-w-[420px]">
          <Sheet.Dialog>
            <Sheet.Handle />
            <Sheet.CloseTrigger />
            <Sheet.Header><Sheet.Heading>Backdrop: {{ variant.label }}</Sheet.Heading></Sheet.Header>
            <Sheet.Body>
              <p class="text-sm text-[color:var(--color-muted)]">
                This sheet uses the <code class="text-[color:var(--color-foreground)]">{{ variant.value }}</code> backdrop variant.
              </p>
            </Sheet.Body>
            <Sheet.Footer><Sheet.Close><Button full-width>Close</Button></Sheet.Close></Sheet.Footer>
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
