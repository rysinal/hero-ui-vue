<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import { TabsTrigger } from 'radix-vue'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { TABS_CONTEXT_KEY } from './context'
import { TAB_CONTEXT_KEY } from './tab-context'

interface TabProps {
  class?: string
  disabled?: boolean
  href?: string
  isDisabled?: boolean
  value: string
}

const props = withDefaults(defineProps<TabProps>(), {
  disabled: undefined,
  isDisabled: undefined,
})
const tabsContext = inject(TABS_CONTEXT_KEY, null)
const finalIsDisabled = computed(() => tabsContext?.isDisabled.value || (props.disabled ?? props.isDisabled))
const isSelected = computed(() => tabsContext?.selectedValue.value === props.value)
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => finalIsDisabled.value)
provide(TAB_CONTEXT_KEY, {
  isDisabled: computed(() => finalIsDisabled.value),
  isSelected: computed(() => isSelected.value),
})

const tabClass = computed(() => composeTwClasses(props.class, tabsContext?.slots.tab()))
</script>

<template>
  <TabsTrigger
    :aria-disabled="dataAttr(finalIsDisabled)"
    :as="props.href ? 'a' : 'button'"
    :class="tabClass"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-selected="dataAttr(isSelected)"
    :data-value="props.value"
    :disabled="finalIsDisabled"
    :href="finalIsDisabled ? undefined : props.href"
    :value="props.value"
    data-slot="tabs-tab"
    v-bind="interactionAttrs"
    v-on="interactionHandlers"
  >
    <slot />
  </TabsTrigger>
</template>
