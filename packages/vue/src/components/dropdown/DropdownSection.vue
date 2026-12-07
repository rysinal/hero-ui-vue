<script setup lang="ts">
import { computed, useId, useSlots } from 'vue'
import { DropdownMenuGroup, DropdownMenuLabel } from 'radix-vue'
import { headerVariants, menuSectionVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'

interface DropdownSectionProps {
  class?: string
  /** Heading rendered above the section's items. */
  title?: string
}

const props = defineProps<DropdownSectionProps>()
const slots = useSlots()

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
