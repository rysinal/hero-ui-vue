<script setup lang="ts">
import { computed, inject, provide, shallowRef, useId, useSlots } from 'vue'
import { DropdownMenuGroup, DropdownMenuLabel } from 'radix-vue'
import { headerVariants, menuSectionVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import {
  DROPDOWN_SECTION_SELECTION_KEY,
  toggleDropdownKey,
  type DropdownKey,
  type DropdownSelectionMode,
} from './context'

interface DropdownSectionProps {
  class?: string
  /** Heading rendered above the section's items. */
  title?: string
  selectionMode?: DropdownSelectionMode
  selectedKeys?: DropdownKey[]
  disallowEmptySelection?: boolean
}

const props = withDefaults(defineProps<DropdownSectionProps>(), { selectionMode: undefined })
const emit = defineEmits<{
  'update:selectedKeys': [keys: DropdownKey[]]
  selectionChange: [keys: DropdownKey[]]
}>()
const slots = useSlots()
const parentSelection = inject(DROPDOWN_SECTION_SELECTION_KEY, null)
const ownKeys = shallowRef<DropdownKey[]>([])
const selectionMode = computed(() => props.selectionMode ?? 'none')
const selectedKeys = computed(() => props.selectedKeys ?? ownKeys.value)
const ownSelection = {
  selectionMode,
  selectedKeys,
  toggleKey(key: DropdownKey) {
    const current = selectedKeys.value
    const next = toggleDropdownKey(current, key, selectionMode.value, props.disallowEmptySelection)
    if (next === current) return
    if (props.selectedKeys === undefined) ownKeys.value = next
    emit('update:selectedKeys', next)
    emit('selectionChange', next)
  },
}
provide(DROPDOWN_SECTION_SELECTION_KEY, computed(() =>
  props.selectionMode === undefined ? parentSelection?.value ?? null : ownSelection,
))

const sectionClass = computed(() => composeTwClasses(props.class, menuSectionVariants()))

// Name the group after its heading explicitly so the relationship does not
// depend on a particular radix version wiring it up for us.
const headingId = `heroui-menu-section-${useId()}`
const hasHeading = computed(() => Boolean(props.title) || Boolean(slots.title))
</script>

<template>
  <DropdownMenuGroup :aria-labelledby="hasHeading ? headingId : undefined" :class="sectionClass" data-slot="menu-section">
    <DropdownMenuLabel
      v-if="hasHeading"
      :id="headingId"
      :class="headerVariants()"
      data-slot="menu-section-heading"
    >
      <slot name="title">{{ props.title }}</slot>
    </DropdownMenuLabel>
    <slot />
  </DropdownMenuGroup>
</template>
