<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, provide, ref, useAttrs, watchEffect } from 'vue'
import { PopoverAnchor } from 'radix-vue'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { SELECT_CONTEXT_KEY, SELECT_FIELD_CONTEXT_KEY, SELECT_TRIGGER_DISABLED_KEY } from '../select/context'
import { AUTOCOMPLETE_CONTEXT_KEY } from './context'

defineOptions({
  inheritAttrs: false,
})

interface AutocompleteTriggerProps {
  class?: string
  disabled?: boolean
  id?: string
  isDisabled?: boolean
}

const props = withDefaults(defineProps<AutocompleteTriggerProps>(), {
  disabled: undefined,
  isDisabled: undefined,
})

const selectContext = inject(SELECT_CONTEXT_KEY, null)
const field = inject(SELECT_FIELD_CONTEXT_KEY, null)
const autocompleteContext = inject(AUTOCOMPLETE_CONTEXT_KEY, null)
const attrs = useAttrs()
const triggerRef = ref<HTMLElement | null>(null)
const finalIsDisabled = computed(
  () => props.disabled ?? props.isDisabled ?? selectContext?.isDisabled.value,
)
provide(SELECT_TRIGGER_DISABLED_KEY, finalIsDisabled)
const initialId = field?.triggerId.value
watchEffect(() => {
  if (field && initialId) field.triggerId.value = props.id ?? initialId
})
const labelledBy = computed(() => {
  if (typeof attrs['aria-labelledby'] === 'string') return attrs['aria-labelledby']
  if (attrs['aria-label']) return undefined
  return [field?.valueId.value, field?.labelId.value].filter(Boolean).join(' ') || undefined
})
const describedBy = computed(() => {
  if (typeof attrs['aria-describedby'] === 'string') return attrs['aria-describedby']
  return selectContext?.isInvalid.value ? field?.errorId.value : field?.descriptionId.value
})
const triggerClass = computed(() =>
  composeTwClasses(props.class, autocompleteContext?.slots.value.trigger()),
)
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => finalIsDisabled.value)
const triggerAttrs = computed(() => ({
  ...attrs,
  ...interactionAttrs.value,
}))

const handleClick = (event: MouseEvent) => {
  const target = event.target as Node | null
  if (!target || finalIsDisabled.value || event.defaultPrevented || !selectContext) return
  if (triggerRef.value?.querySelector('[data-slot="autocomplete-clear-button"]')?.contains(target)) return
  selectContext.setOpen(!selectContext.isOpen.value)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.target !== event.currentTarget || event.defaultPrevented || finalIsDisabled.value) return
  if (!['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) return
  event.preventDefault()
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') selectContext?.setOpen(true)
  else triggerRef.value?.click()
}

onMounted(() => {
  selectContext?.setTriggerElement(triggerRef.value)
})

onBeforeUnmount(() => {
  selectContext?.setTriggerElement(null)
})
</script>

<template>
  <PopoverAnchor as-child>
    <div
      ref="triggerRef"
      v-bind="triggerAttrs"
      :id="field?.triggerId.value ?? props.id"
      :aria-controls="selectContext?.isOpen.value ? selectContext.listboxId : undefined"
      :aria-describedby="describedBy"
      :aria-disabled="dataAttr(finalIsDisabled)"
      :aria-expanded="selectContext?.isOpen.value ?? false"
      aria-haspopup="listbox"
      :aria-invalid="dataAttr(selectContext?.isInvalid.value)"
      :aria-labelledby="labelledBy"
      :class="triggerClass"
      :data-disabled="dataAttr(finalIsDisabled)"
      :data-open="dataAttr(selectContext?.isOpen.value)"
      :tabindex="finalIsDisabled ? -1 : 0"
      data-slot="autocomplete-trigger"
      role="button"
      @click="handleClick"
      @keydown="handleKeydown"
      v-on="interactionHandlers"
    >
      <slot :is-disabled="finalIsDisabled" :is-open="selectContext?.isOpen.value" />
    </div>
  </PopoverAnchor>
</template>
