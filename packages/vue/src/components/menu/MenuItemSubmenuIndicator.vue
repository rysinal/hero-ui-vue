<script setup lang="ts">
import { computed, inject } from 'vue'
import { Primitive } from 'radix-vue'
import { composeTwClasses } from '../../utils'
import { MENU_ITEM_CONTEXT_KEY } from './context'
import type { MenuItemSubmenuIndicatorProps } from './types'

const props = withDefaults(defineProps<MenuItemSubmenuIndicatorProps>(), { as: 'span' })
const context = inject(MENU_ITEM_CONTEXT_KEY, null)

const indicatorClass = computed(() =>
  composeTwClasses(props.class, context?.slots.value.submenuIndicator()),
)
// React renders nothing unless the item actually opens a submenu.
const hasSubmenu = computed(() => context?.hasSubmenu.value ?? false)
</script>

<template>
  <Primitive
    v-if="hasSubmenu"
    :as="props.as"
    :as-child="props.asChild"
    :class="indicatorClass"
    aria-hidden="true"
    data-slot="submenu-indicator"
  >
    <slot>
      <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path d="m9 18 6-6-6-6" />
      </svg>
    </slot>
  </Primitive>
</template>
