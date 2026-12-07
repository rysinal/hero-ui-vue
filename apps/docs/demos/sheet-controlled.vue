<script setup lang="ts">
import { shallowRef } from 'vue'
import { Button, Sheet } from '@rysinal/heroui-vue'

const open = shallowRef(false)
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <Button size="sm" variant="secondary" @click="open = true">Open Sheet</Button>
    <Button size="sm" variant="secondary" @click="open = !open">Toggle</Button>
    <p class="m-0! text-xs text-muted">
      Status: <span class="font-mono font-medium text-[color:var(--color-foreground)]">{{ open ? 'open' : 'closed' }}</span>
    </p>
    <Sheet :is-open="open" @open-change="open = $event">
      <Sheet.Backdrop>
        <Sheet.Content class="max-w-[420px]">
          <Sheet.Dialog>
            <Sheet.Handle />
            <Sheet.CloseTrigger />
            <Sheet.Header><Sheet.Heading>Controlled Sheet</Sheet.Heading></Sheet.Header>
            <Sheet.Body>
              <p class="text-sm text-[color:var(--color-muted)]">This sheet is controlled via <code>isOpen</code> and <code>open-change</code>. The parent manages the state externally.</p>
            </Sheet.Body>
            <Sheet.Footer><Sheet.Close><Button>Close</Button></Sheet.Close></Sheet.Footer>
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
