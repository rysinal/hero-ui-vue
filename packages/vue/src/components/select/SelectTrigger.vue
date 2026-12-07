<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, provide, ref, useAttrs, watchEffect } from 'vue'
import { PopoverTrigger } from 'radix-vue'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { SELECT_CONTEXT_KEY, SELECT_FIELD_CONTEXT_KEY, SELECT_TRIGGER_DISABLED_KEY } from './context'

defineOptions({
  inheritAttrs: false,
})

interface SelectTriggerProps {
  class?: string
  disabled?: boolean
  id?: string
  isDisabled?: boolean
}

const props = withDefaults(defineProps<SelectTriggerProps>(), {
  disabled: undefined,
  isDisabled: undefined,
})

const context = inject(SELECT_CONTEXT_KEY, null)
const field = inject(SELECT_FIELD_CONTEXT_KEY, null)
const attrs = useAttrs()
const triggerRef = ref<HTMLButtonElement | null>(null)
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled ?? context?.isDisabled.value)
provide(SELECT_TRIGGER_DISABLED_KEY, finalIsDisabled)
const triggerClass = computed(() => composeTwClasses(props.class, context?.slots.value.trigger()))
const { interactionAttrs, interactionHandlers } = useInteractionStates(() => finalIsDisabled.value)
const triggerAttrs = computed(() => ({
  ...attrs,
  ...interactionAttrs.value,
}))
const triggerId = field?.triggerId.value
watchEffect(() => {
  if (field && triggerId) field.triggerId.value = props.id ?? triggerId
})
const labelledBy = computed(() => {
  const explicit = attrs['aria-labelledby']
  if (typeof explicit === 'string') return explicit
  if (attrs['aria-label']) return undefined
  return [field?.valueId.value, field?.labelId.value].filter(Boolean).join(' ') || undefined
})
const describedBy = computed(() => {
  const part = context?.isInvalid.value ? field?.errorId.value : field?.descriptionId.value
  const explicit = attrs['aria-describedby']
  return [typeof explicit === 'string' ? explicit : undefined, part].filter(Boolean).join(' ') || undefined
})

function handleKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || finalIsDisabled.value || !context || context.isOpen.value) return

  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    if (context.openingFocus) context.openingFocus.value = event.key === 'ArrowUp' ? 'last' : 'first'
    event.preventDefault()
    context.setOpen(true)
  } else if ((event.key === 'Delete' || event.key === 'Backspace') && context.hasClearButton?.() && context.hasSelection.value) {
    event.preventDefault()
    event.stopPropagation()
    context.clearSelection?.()
  }
}

onMounted(() => {
  context?.setTriggerElement(triggerRef.value)
})

onBeforeUnmount(() => {
  context?.setTriggerElement(null)
})
</script>

<template>
  <PopoverTrigger as-child>
    <button
      ref="triggerRef"
      v-bind="triggerAttrs"
      :id="field?.triggerId.value ?? props.id"
      :aria-controls="context?.isOpen.value ? context.listboxId : undefined"
      :aria-describedby="describedBy"
      :aria-disabled="dataAttr(finalIsDisabled)"
      :aria-expanded="context?.isOpen.value ?? false"
      aria-haspopup="listbox"
      :aria-invalid="dataAttr(context?.isInvalid.value)"
      :aria-labelledby="labelledBy"
      :class="triggerClass"
      :data-disabled="dataAttr(finalIsDisabled)"
      :data-open="dataAttr(context?.isOpen.value)"
      :disabled="finalIsDisabled"
      data-slot="select-trigger"
      type="button"
      @keydown="handleKeydown"
      v-on="interactionHandlers"
    >
      <slot :is-disabled="finalIsDisabled" :is-open="context?.isOpen.value" />
    </button>
  </PopoverTrigger>
</template>
