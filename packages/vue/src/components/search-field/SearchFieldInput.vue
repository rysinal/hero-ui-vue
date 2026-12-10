<script setup lang="ts">
import { computed, inject, nextTick } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import { SEARCH_FIELD_CONTEXT_KEY } from './context'

interface SearchFieldInputProps {
  class?: string
  id?: string
  placeholder?: string
}

const props = defineProps<SearchFieldInputProps>()
const emit = defineEmits<{
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
  input: [event: Event]
}>()

const searchFieldContext = inject(SEARCH_FIELD_CONTEXT_KEY, null)
const labels = inject(SELECT_FIELD_CONTEXT_KEY, null)
const describedBy = computed(() => [
  labels?.descriptionId.value, labels?.errorId.value,
].filter(Boolean).join(' ') || undefined)
const inputClass = computed(() =>
  composeTwClasses(props.class, searchFieldContext?.slots.value.input()),
)

const handleInput = async (event: Event) => {
  const target = event.target as HTMLInputElement
  searchFieldContext?.updateValue(target.value)
  emit('input', event)

  // 受控值未更新时，Vue 不会重新写入被浏览器改过的输入框。
  if (!searchFieldContext || target.value === searchFieldContext.value.value) return
  await nextTick()
  const value = searchFieldContext.value.value
  if (target.value !== value) target.value = value
}

const handleFocus = (event: FocusEvent) => {
  searchFieldContext?.setFocused(true)
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  searchFieldContext?.setFocused(false)
  emit('blur', event)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter') {
    searchFieldContext?.submit()
  }
}
</script>

<template>
  <input
    :id="props.id ?? labels?.triggerId.value"
    :ref="(element) => { if (searchFieldContext) searchFieldContext.inputRef.value = element as HTMLInputElement | null }"
    :aria-disabled="dataAttr(searchFieldContext?.isDisabled.value)"
    :aria-describedby="describedBy"
    :aria-invalid="dataAttr(searchFieldContext?.isInvalid.value)"
    :class="inputClass"
    :data-disabled="dataAttr(searchFieldContext?.isDisabled.value)"
    :data-invalid="dataAttr(searchFieldContext?.isInvalid.value)"
    :data-required="dataAttr(searchFieldContext?.isRequired.value)"
    :disabled="searchFieldContext?.isDisabled.value"
    :name="searchFieldContext?.name.value"
    :placeholder="props.placeholder"
    :readonly="searchFieldContext?.isReadOnly.value"
    :required="searchFieldContext?.isRequired.value"
    :value="searchFieldContext?.value.value"
    data-slot="search-field-input"
    type="search"
    @blur="handleBlur"
    @focus="handleFocus"
    @input="handleInput"
    @keydown="handleKeydown"
  />
</template>
