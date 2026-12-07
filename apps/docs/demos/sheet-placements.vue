<script setup lang="ts">
import { Button, Sheet } from '@rysinal/heroui-vue'

const placements = ['bottom', 'top', 'left', 'right'] as const
const title = (placement: string) => placement.charAt(0).toUpperCase() + placement.slice(1)
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Sheet v-for="placement in placements" :key="placement" :placement="placement">
      <Sheet.Trigger><Button variant="secondary">{{ title(placement) }}</Button></Sheet.Trigger>
      <Sheet.Backdrop variant="blur">
        <Sheet.Content :class="placement === 'left' || placement === 'right' ? 'w-[400px]! max-w-[96vw]' : undefined">
          <Sheet.Dialog>
            <Sheet.CloseTrigger />
            <Sheet.Handle v-if="placement === 'bottom'" />
            <Sheet.Header><Sheet.Heading>{{ title(placement) }} Sheet</Sheet.Heading></Sheet.Header>
            <Sheet.Body>
              <p class="text-sm text-[color:var(--color-muted)]">
                This sheet slides in from the <strong>{{ placement }}</strong> edge of the screen with a smooth spring-like animation.
              </p>
            </Sheet.Body>
            <Sheet.Footer>
              <Sheet.Close><Button variant="secondary">Cancel</Button></Sheet.Close>
              <Sheet.Close><Button variant="secondary">Done</Button></Sheet.Close>
            </Sheet.Footer>
            <Sheet.Handle v-if="placement === 'top'" />
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
