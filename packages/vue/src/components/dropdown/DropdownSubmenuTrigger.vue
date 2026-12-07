<script setup lang="ts">
import { computed, defineComponent, inject, provide } from 'vue'
import { DropdownMenuPortal, DropdownMenuSub, DropdownMenuSubContent } from 'radix-vue'
import { composeTwClasses } from '../../utils'
import { DROPDOWN_CONTEXT_KEY, DROPDOWN_SUBMENU_KEY } from './context'

interface DropdownSubmenuTriggerProps {
  class?: string
  offset?: number
}

const props = withDefaults(defineProps<DropdownSubmenuTriggerProps>(), {
  offset: 4,
})

const context = inject(DROPDOWN_CONTEXT_KEY, null)
const popoverClass = computed(() => composeTwClasses(props.class, context?.slots.value.popover()))

const TriggerScope = defineComponent({
  setup(_, { slots }) {
    provide(DROPDOWN_SUBMENU_KEY, true)
    return () => slots.default?.()
  },
})
</script>

<template>
  <DropdownMenuSub data-slot="dropdown-submenu-trigger">
    <!-- First child is the trigger item; the rest becomes the submenu. -->
    <TriggerScope><slot name="trigger" /></TriggerScope>
    <DropdownMenuPortal>
      <DropdownMenuSubContent
        :class="popoverClass"
        :side-offset="props.offset"
        style="--trigger-anchor-point: var(--radix-dropdown-menu-content-transform-origin)"
        data-slot="dropdown-popover"
      >
        <slot />
      </DropdownMenuSubContent>
    </DropdownMenuPortal>
  </DropdownMenuSub>
</template>
