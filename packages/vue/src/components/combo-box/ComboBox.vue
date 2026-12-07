<script setup lang="ts">
import { computed, nextTick, provide, shallowRef, useId, watch } from 'vue'
import { PopoverRoot } from 'radix-vue'
import { comboBoxVariants } from '@rysinal/heroui-vue-styles'
import { useCollectionNavigation } from '../../composables'
import { composeTwClasses, dataAttr } from '../../utils'
import { SELECT_CONTEXT_KEY, SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import { useSelectState } from '../select/useSelectState'
import { COMBO_BOX_CONTEXT_KEY, type ComboBoxKey, type ComboBoxSelection, type ComboBoxValidate } from './context'

defineOptions({ inheritAttrs: false })

interface ComboBoxProps {
  as?: string
  class?: string
  modelValue?: ComboBoxSelection
  value?: ComboBoxSelection
  defaultValue?: ComboBoxSelection
  selectedKey?: ComboBoxKey | null
  defaultSelectedKey?: ComboBoxKey | null
  selectionMode?: 'single' | 'multiple'
  inputValue?: string
  defaultInputValue?: string
  isOpen?: boolean
  defaultOpen?: boolean
  placeholder?: string
  isDisabled?: boolean
  isReadOnly?: boolean
  isRequired?: boolean
  isInvalid?: boolean
  fullWidth?: boolean
  disabledKeys?: ComboBoxKey[]
  allowsCustomValue?: boolean
  filter?: (textValue: string, inputValue: string) => boolean
  defaultFilter?: (textValue: string, inputValue: string) => boolean
  menuTrigger?: 'focus' | 'input' | 'manual'
  name?: string
  formValue?: 'key' | 'text'
  validationBehavior?: 'native' | 'aria'
  validate?: ComboBoxValidate
  variant?: 'primary' | 'secondary'
}

const props = withDefaults(defineProps<ComboBoxProps>(), {
  allowsCustomValue: false,
  as: 'div',
  defaultInputValue: '',
  defaultOpen: false,
  disabledKeys: () => [],
  formValue: 'key',
  fullWidth: false,
  isDisabled: undefined,
  isInvalid: undefined,
  isOpen: undefined,
  isReadOnly: false,
  isRequired: undefined,
  menuTrigger: 'focus',
  selectionMode: 'single',
  validationBehavior: 'native',
})

const emit = defineEmits<{
  'update:modelValue': [value: ComboBoxSelection]
  'update:value': [value: ComboBoxSelection]
  'update:selectedKey': [value: ComboBoxKey | null]
  'update:inputValue': [value: string]
  'update:isOpen': [value: boolean]
  openChange: [value: boolean]
  selectionChange: [value: ComboBoxKey | null]
  change: [value: ComboBoxSelection]
}>()

const internalInput = shallowRef(props.defaultInputValue)
const editing = shallowRef(Boolean(props.inputValue ?? props.defaultInputValue))
const committedText = shallowRef<string>()
const inputElement = shallowRef<HTMLInputElement | null>(null)
const validationAttempted = shallowRef(false)
const nativeInputError = shallowRef('')
const inputValue = computed(() => props.inputValue ?? internalInput.value)
const slots = computed(() => comboBoxVariants({ fullWidth: props.fullWidth }))
const comboBoxClass = computed(() => composeTwClasses(props.class, slots.value.base()))
const isDisabled = computed(() => props.isDisabled)
const isRequired = computed(() => props.isRequired)
const isReadOnly = computed(() => props.isReadOnly)
const isInvalid = computed(() => (props.isInvalid ?? false) || Boolean(displayedError.value))
const placeholder = computed(() => props.placeholder ?? '')

const selection = useSelectState(props, {
  isDisabled, isInvalid, isRequired, placeholder,
  matchesFilter: (text) => !editing.value || !inputValue.value || (props.filter ?? props.defaultFilter ?? defaultFilter)(text, inputValue.value),
  onOpenChange: (open) => {
    emit('update:isOpen', open)
    emit('openChange', open)
  },
  onSelectionChange,
  slots: computed(() => slots.value as never),
})
const selectedKeys = selection.selectedKeys
const selectedKey = computed(() => selectedKeys.value[0] ?? null)
const selectedText = computed(() => selection.selectedItems.value[0]?.textValue ?? '')
const isOpen = computed(() => !isReadOnly.value && !isDisabled.value && selection.isOpen.value)
const nativeMode = computed(() => props.validationBehavior === 'native')
const missingValue = computed(() => Boolean(isRequired.value && !isDisabled.value && !isReadOnly.value &&
  !(props.allowsCustomValue ? inputValue.value.trim() : selectedKeys.value.length)))
const nativeRequired = computed(() => nativeMode.value && Boolean(isRequired.value) &&
  (props.selectionMode === 'single' || selectedKeys.value.length === 0))
const customError = computed(getCustomError)
const requiredError = computed(() => nativeMode.value && missingValue.value ? (nativeInputError.value || 'Please select an option.') : '')
const displayedError = computed(() => !nativeMode.value || validationAttempted.value || props.isInvalid ? (customError.value || requiredError.value) : '')
const nativeValidation = computed(() => nativeMode.value ? (customError.value || (inputValue.value ? requiredError.value : '')) : '')
const formValues = computed(() => {
  if (props.allowsCustomValue) return [inputValue.value]
  const items = props.formValue === 'text' ? selection.selectedItems.value.map((item) => item.textValue) : selection.hiddenInputValues.value
  return items.length || props.selectionMode === 'multiple' ? items : ['']
})

function writeInput(value: string) {
  if (internalInput.value === value && inputValue.value === value) return
  internalInput.value = value
  emit('update:inputValue', value)
}

function setOpen(open: boolean) {
  if (open === selection.isOpen.value || (open && (isReadOnly.value || isDisabled.value))) return
  selection.setOpen(open)
}

function setInputValue(value: string) {
  if (isReadOnly.value || isDisabled.value) return
  editing.value = true
  writeInput(value)
  if (props.menuTrigger !== 'manual') setOpen(true)
}

function onSelectionChange(keys: ComboBoxKey[], value: ComboBoxSelection) {
  const key = keys[0] ?? null
  emit('update:modelValue', value)
  emit('update:value', value)
  emit('change', value)
  if (props.selectionMode === 'single') {
    emit('update:selectedKey', key)
    emit('selectionChange', key)
  }
  if (committedText.value !== undefined && !keys.length) return
  committedText.value = undefined
  editing.value = false
  writeInput(props.selectionMode === 'multiple' ? '' : selectedText.value)
}

function defaultFilter(text: string, query: string) {
  return text.toLocaleLowerCase().includes(query.toLocaleLowerCase())
}

function getCustomError() {
  if (isDisabled.value || isReadOnly.value) return ''
  const result = props.validate?.({ inputValue: inputValue.value, selectedKey: selectedKey.value, selectedKeys: selectedKeys.value })
  if (typeof result === 'string') return result
  if (Array.isArray(result)) return result.join(' ')
  if (result === false) return 'Please select a valid option.'
  return ''
}

const id = useId()
const listboxId = `heroui-combobox-listbox-${id}`
const labelId = shallowRef<string>()
const inputId = shallowRef(`heroui-combobox-input-${id}`)
const descriptionId = shallowRef<string>()
const errorId = shallowRef<string>()
const describedBy = computed(() => isInvalid.value ? errorId.value : descriptionId.value)
const navigation = useCollectionNavigation({
  loop: true,
  activedescendant: true,
  enableTypeahead: false,
  defaultActiveKey: () => selectedKey.value ?? undefined,
})
const activeDescendantId = computed(() => {
  const el = navigation.activeElement()
  return isOpen.value && el ? el.id : undefined
})

watch(selectedText, (label) => {
  if (props.selectionMode === 'single' && !editing.value) internalInput.value = label
}, { immediate: true })

watch(() => props.inputValue, (value) => {
  if (value !== undefined) editing.value = Boolean(value && value !== selectedText.value)
})
watch(inputValue, () => { if (isOpen.value) void nextTick(() => navigation.reset()) })
watch(isOpen, (open) => {
  if (open) void nextTick(() => navigation.reset())
  else navigation.clear()
})

function commitActive() {
  const key = navigation.activeKey.value
  if (key == null || selection.context.disabledKeySet.value.has(key)) return false
  const keys = props.selectionMode === 'single' ? [key] : [...selectedKeys.value]
  if (props.selectionMode === 'multiple') {
    const index = keys.indexOf(key)
    if (index < 0) keys.push(key)
    else keys.splice(index, 1)
  }
  selection.context.setSelectedKeys(keys)
  return true
}

function finishEditing(keepText: boolean) {
  if (!editing.value) return
  if (keepText && props.allowsCustomValue && props.selectionMode === 'single') {
    committedText.value = inputValue.value
    if (selectedKey.value !== null && inputValue.value !== selectedText.value) selection.clearSelection()
  } else {
    writeInput(props.selectionMode === 'single' ? (committedText.value ?? selectedText.value) : '')
  }
  editing.value = false
}

function onInputFocusChange(focused: boolean) {
  if (focused) {
    if (props.menuTrigger === 'focus') setOpen(true)
  } else {
    finishEditing(true)
    setOpen(false)
  }
}

function onInputKeydown(event: KeyboardEvent) {
  if (isDisabled.value || isReadOnly.value || event.defaultPrevented || event.isComposing) return
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowUp':
      if (!isOpen.value) {
        event.preventDefault()
        setOpen(true)
        void nextTick(() => navigation.reset(event.key === 'ArrowUp' ? 'last' : 'first'))
      } else navigation.onKeydown(event)
      break
    case 'PageUp':
    case 'PageDown':
      if (isOpen.value) navigation.onKeydown(event)
      break
    case 'Enter':
      if (isOpen.value) {
        event.preventDefault()
        if (!commitActive()) {
          finishEditing(true)
          setOpen(false)
        }
      }
      break
    case 'Escape':
      if (isOpen.value || editing.value) {
        event.preventDefault()
        finishEditing(false)
        setOpen(false)
      }
      break
    default:
  }
}

provide(COMBO_BOX_CONTEXT_KEY, {
  activeDescendantId,
  describedBy,
  inputElement,
  inputValue,
  isDisabled,
  isInvalid,
  isOpen,
  isReadOnly,
  isRequired,
  listboxId,
  nativeInputError,
  nativeMode,
  nativeRequired,
  nativeValidation,
  onInputFocusChange,
  onInputKeydown,
  placeholder: computed(() => props.placeholder),
  setInputValue,
  setOpen,
  slots,
  validationAttempted,
  variant: computed(() => props.variant),
})

provide(SELECT_FIELD_CONTEXT_KEY, { descriptionId, errorId, labelId, triggerId: inputId, valueId: shallowRef(''), validationMessage: displayedError })
provide(SELECT_CONTEXT_KEY, {
  ...selection.context,
  collectionNavigation: navigation,
  isOpen,
  labelId,
  listboxId,
  setOpen,
})
</script>

<template>
  <PopoverRoot :open="isOpen" @update:open="setOpen">
    <component
      :is="props.as"
      v-bind="$attrs"
      :class="comboBoxClass"
      :data-disabled="dataAttr(props.isDisabled)"
      :data-invalid="dataAttr(isInvalid)"
      :data-open="dataAttr(isOpen)"
      :data-required="dataAttr(isRequired)"
      data-slot="combo-box"
    >
      <slot :input-value="inputValue" :is-open="isOpen" :selected-key="selectedKey" :selected-keys="selectedKeys" />
      <template v-if="props.name && !isDisabled">
        <input v-for="(value, index) in formValues" :key="index" type="hidden" :name="props.name" :value="value" />
      </template>
    </component>
  </PopoverRoot>
</template>
