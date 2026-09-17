<script setup lang="ts">
import { computed, useId } from 'vue'
import { listboxSectionVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'

interface ListBoxSectionProps {
  class?: string
  /**
   * Accessible name for the group. A section groups related options; without a
   * name a screen reader announces it as an unlabelled group. The caller can
   * either pass this or render its own labelled heading in the default slot.
   */
  label?: string
}

const props = defineProps<ListBoxSectionProps>()
const sectionClass = computed(() => composeTwClasses(props.class, listboxSectionVariants()))

// Stable id tying the group to a visually-hidden name node. A caller-supplied
// heading in the slot still takes precedence visually; this only guarantees an
// accessible group name when the `label` prop is used.
const labelId = `heroui-listbox-section-${useId()}`
</script>

<template>
  <div
    :aria-labelledby="props.label ? labelId : undefined"
    :class="sectionClass"
    data-slot="list-box-section"
    role="group"
  >
    <span v-if="props.label" :id="labelId" class="sr-only">{{ props.label }}</span>
    <slot />
  </div>
</template>
