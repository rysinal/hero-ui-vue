<script setup lang="ts">
import { computed, provide, shallowRef, useAttrs, useId } from 'vue'
import { listboxSectionVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import { MENU_SLOT_IDS_KEY } from '../menu/slotIds'

interface ListBoxSectionProps {
  class?: string
  /** Accessible name for the group when not using a Header. */
  label?: string
}

const props = defineProps<ListBoxSectionProps>()
const attrs = useAttrs()
const sectionClass = computed(() => composeTwClasses(props.class, listboxSectionVariants()))
const labelId = `heroui-listbox-section-${useId()}`
const header = shallowRef<string>()
provide(MENU_SLOT_IDS_KEY, { header })

const labelledBy = () => attrs['aria-labelledby'] as string | undefined
  ?? (attrs['aria-label'] ? undefined : props.label ? labelId : header.value)
</script>

<template>
  <div
    :aria-labelledby="labelledBy()"
    :class="sectionClass"
    data-slot="list-box-section"
    role="group"
  >
    <span v-if="props.label" :id="labelId" class="sr-only">{{ props.label }}</span>
    <slot />
  </div>
</template>
