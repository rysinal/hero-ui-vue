<script setup lang="ts">
import { computed, inject } from 'vue'
import { ChevronUp } from '@lucide/vue'
import { composeTwClasses } from '../../utils'
import { TABLE_CONTEXT_KEY, type SortDirection } from './context'

const props = withDefaults(defineProps<{ class?: string; showIndicator?: boolean; sortDirection?: SortDirection }>(), {
  showIndicator: true,
})
const context = inject(TABLE_CONTEXT_KEY, null)
const slots = computed(() => context?.slots.value)
</script>

<template>
  <span
    :class="composeTwClasses(props.class, slots?.sortableColumnHeader())"
    :data-direction="props.sortDirection"
    data-slot="table-sortable-column-header"
  >
    <slot />
    <span
      v-if="props.showIndicator && props.sortDirection"
      :class="slots?.sortableColumnIndicator()"
      :data-direction="props.sortDirection"
      aria-hidden="true"
      data-slot="table-sortable-column-indicator"
    >
      <slot name="indicator" :direction="props.sortDirection"><ChevronUp :size="12" /></slot>
    </span>
  </span>
</template>
