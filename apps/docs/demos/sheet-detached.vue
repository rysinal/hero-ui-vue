<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'

const placements = ['bottom', 'top', 'left', 'right'] as const
const title = (placement: string) => placement.charAt(0).toUpperCase() + placement.slice(1)
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Sheet v-for="placement in placements" :key="placement" :placement="placement" is-detached>
      <Sheet.Trigger><Button variant="secondary">{{ title(placement) }}</Button></Sheet.Trigger>
      <Sheet.Backdrop>
        <Sheet.Content :class="placement === 'left' || placement === 'right' ? 'w-[310px]! max-w-[calc(100vw-16px)]' : 'max-w-[420px]'">
          <Sheet.Dialog>
            <Sheet.Handle v-if="placement === 'bottom'" />
            <Sheet.Body class="flex flex-col gap-4 py-5!">
              <Sheet.Heading>Detached {{ placement }}</Sheet.Heading>
              <p class="text-sm text-[color:var(--color-muted)]">The sheet floats away from the viewport edge with rounded corners on all sides.</p>
            </Sheet.Body>
            <Sheet.Handle v-if="placement === 'top'" />
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
