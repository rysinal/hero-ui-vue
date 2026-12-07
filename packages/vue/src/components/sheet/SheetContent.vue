<script setup lang="ts">
import { useSheetContext } from './context'
import { useSheetBehavior } from './overlayContext'

const context = useSheetContext()
const { scroll, isEntering, isExiting } = useSheetBehavior()

function probeStyle(value: string | number) {
  return { [scroll.vertical.value ? 'height' : 'width']: typeof value === 'number' ? `${value}px` : value }
}
</script>

<template>
  <div
    :class="context.slots.value.content()"
    :data-detached="context.isDetached.value ? '' : undefined"
    :data-entering="isEntering ? '' : undefined"
    :data-exiting="isExiting ? '' : undefined"
    :data-expanded="scroll.expanded.value ? '' : undefined"
    :data-has-descendants="context.descendants.value > 0 ? '' : undefined"
    :data-placement="context.placement.value"
    :data-position="context.placement.value"
    :data-snap-points="context.snapPoints.value.length ? '' : undefined"
    :data-stack-index="context.stackIndex"
    :data-swipe-direction="context.placement.value"
    data-slot="sheet-content"
  >
    <slot
      :is-entering="isEntering"
      :is-exiting="isExiting"
      :is-expanded="scroll.expanded.value"
      :stack-index="context.stackIndex"
      :swipe-direction="context.placement.value"
    />
    <div
      v-for="(value, index) in context.snapPoints.value"
      :key="index"
      aria-hidden="true"
      class="sheet__size-probe"
      :style="probeStyle(value)"
      data-sheet-size-probe
    />
  </div>
</template>
