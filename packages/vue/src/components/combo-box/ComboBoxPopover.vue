<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import { PopoverContent, PopoverPortal } from 'radix-vue'
import { composeTwClasses } from '../../utils'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import { COMBO_BOX_CONTEXT_KEY } from './context'

defineOptions({ inheritAttrs: false })

interface ComboBoxPopoverProps {
  class?: string
  placement?: 'top' | 'bottom'
  offset?: number
  portalContainer?: HTMLElement | string | null
}

const props = withDefaults(defineProps<ComboBoxPopoverProps>(), {
  offset: 8,
  placement: 'bottom',
  portalContainer: null,
})

const context = inject(COMBO_BOX_CONTEXT_KEY, null)
provide(SELECT_FIELD_CONTEXT_KEY, null)

const popoverClass = computed(() => composeTwClasses(props.class, context?.slots.value.popover()))
const portalTarget = computed(() => props.portalContainer ?? 'body')
const popoverStyle = computed(() => ({
  '--trigger-anchor-point': 'var(--radix-popover-content-transform-origin)',
  '--trigger-width': 'var(--radix-popover-trigger-width)',
}))

function keepInput(event: CustomEvent<{ originalEvent: Event }>) {
  const target = event.detail.originalEvent.target
  if (target instanceof Node && context?.inputElement.value?.closest('[data-slot="combo-box-input-group"]')?.contains(target)) {
    event.preventDefault()
  }
}
</script>

<template>
  <PopoverPortal :to="portalTarget">
    <PopoverContent
      v-bind="$attrs"
      :class="popoverClass"
      :collision-padding="12"
      :side="props.placement"
      :side-offset="props.offset"
      :style="popoverStyle"
      align="start"
      data-slot="combo-box-popover"
      @interact-outside="keepInput"
      @open-auto-focus.prevent
      @close-auto-focus.prevent
    >
      <slot />
    </PopoverContent>
  </PopoverPortal>
</template>
