<script setup lang="ts">
import { computed, inject, provide, shallowRef, useAttrs, useId, useTemplateRef, watch } from 'vue'
import { menuItemVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { LABEL_TEXT_ONLY_KEY } from '../label/context'
import { MENU_CLOSE_ON_SELECT_KEY, MENU_CONTEXT_KEY, MENU_ITEM_CONTEXT_KEY, MENU_SELECTION_KEY } from './context'
import { MENU_SLOT_IDS_KEY } from './slotIds'
import type { MenuItemProps, MenuItemState } from './types'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<MenuItemProps>(), { shouldCloseOnSelect: undefined, variant: 'default' })
const emit = defineEmits<{ action: [key: string | number, value?: object] }>()
defineSlots<{ default?(props: MenuItemState): unknown }>()

const attrs = useAttrs()
const menu = inject(MENU_CONTEXT_KEY, null)
const selection = inject(MENU_SELECTION_KEY, null)
const closeOnSelect = inject(MENU_CLOSE_ON_SELECT_KEY, null)
const element = useTemplateRef<HTMLElement>('item')
const generatedKey = useId()
const key = computed(() => props.id ?? generatedKey)
const isDisabled = computed(() => props.isDisabled || menu?.disabledKeys.value.has(key.value) === true)
const hasSubmenu = computed(() => attrs['aria-haspopup'] === 'menu' || attrs['aria-haspopup'] === true || attrs['aria-haspopup'] === 'true')
const isSelected = computed(() => selection?.value?.isSelected(key.value, isDisabled.value) ?? false)
const mode = computed(() => selection?.value?.mode.value ?? 'none')
const slots = computed(() => menuItemVariants({ variant: props.variant }))
const itemClass = computed(() => composeTwClasses(props.class, slots.value.item()))
const role = computed(() => {
  if (hasSubmenu.value || mode.value === 'none') return 'menuitem'
  return mode.value === 'single' ? 'menuitemradio' : 'menuitemcheckbox'
})
const active = computed(() => !isDisabled.value && menu?.navigation.isActive(key.value))

const label = shallowRef<string>()
const description = shallowRef<string>()
const keyboard = shallowRef<string>()
const labelledBy = () => (attrs['aria-labelledby'] as string | undefined)
  ?? (attrs['aria-label'] ? undefined : label.value)
const describedBy = () => [attrs['aria-describedby'], description.value, keyboard.value].filter(Boolean).join(' ') || undefined
provide(MENU_SLOT_IDS_KEY, { label, description, keyboard })
provide(LABEL_TEXT_ONLY_KEY, 'composed')

const interactions = useInteractionStates(isDisabled)
const state = computed<MenuItemState>(() => ({
  hasSubmenu: hasSubmenu.value,
  isDisabled: isDisabled.value,
  isFocused: interactions.isFocused.value,
  isFocusVisible: interactions.isFocusVisible.value,
  isHovered: interactions.isHovered.value && !isDisabled.value,
  isOpen: hasSubmenu.value && (attrs['aria-expanded'] === 'true' || attrs['aria-expanded'] === true),
  isPressed: interactions.isPressed.value,
  isSelected: isSelected.value,
  selectionMode: mode.value,
}))
provide(MENU_ITEM_CONTEXT_KEY, { slots, isSelected, hasSubmenu, state })

watch([element, key], ([el, id], _, cleanup) => {
  if (!menu || !el) return
  menu.navigation.register(id, {
    el,
    isDisabled: () => isDisabled.value,
    textValue: () => props.textValue ?? el.querySelector('[data-slot="label"]')?.textContent?.trim() ?? el.textContent?.trim() ?? '',
  })
  cleanup(() => menu.navigation.unregister(id))
}, { flush: 'post' })

watch(isDisabled, (disabled) => {
  if (disabled && menu?.navigation.isActive(key.value)) menu.navigation.clear()
})

function reportAction(keyboardKey?: 'Enter' | ' ') {
  if (!props.href) selection?.value?.toggle(key.value)
  emit('action', key.value, props.value)
  menu?.reportAction(key.value, props.value)
  const defaultsToClose = !!props.href || keyboardKey === 'Enter' || mode.value === 'none'
    || (keyboardKey === undefined && mode.value !== 'multiple')
  if (props.shouldCloseOnSelect ?? closeOnSelect?.value ?? defaultsToClose) menu?.close()
}

function handleClick(event: MouseEvent) {
  if (isDisabled.value) event.preventDefault()
  if (isDisabled.value || hasSubmenu.value || event.defaultPrevented) return
  reportAction()
}

function handleKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || event.target !== element.value) return
  if (event.key !== 'Enter' && event.key !== ' ') return
  if (isDisabled.value || hasSubmenu.value) return
  if (props.href && event.key === 'Enter') return
  event.preventDefault()
  if (event.repeat) return
  if (props.href) element.value?.click()
  else reportAction(event.key)
}

const handlers = {
  ...interactions.interactionHandlers,
  focus(event: FocusEvent) {
    interactions.interactionHandlers.focus(event)
    menu?.navigation.setActive(key.value)
  },
  keydown(event: KeyboardEvent) {
    interactions.interactionHandlers.keydown(event)
    handleKeydown(event)
  },
  pointerenter(event: PointerEvent) {
    if (event.pointerType === 'touch' || isDisabled.value) return
    interactions.interactionHandlers.pointerenter()
    if (!element.value?.ownerDocument.activeElement?.matches(':focus-visible')) {
      element.value?.focus({ preventScroll: true })
    }
  },
}
</script>

<template>
  <component
    :is="props.href ? 'a' : 'div'"
    ref="item"
    v-bind="{ ...attrs, ...interactions.interactionAttrs.value }"
    :aria-checked="role !== 'menuitem' ? isSelected : undefined"
    :aria-describedby="describedBy()"
    :aria-disabled="dataAttr(isDisabled)"
    :aria-labelledby="labelledBy()"
    :class="itemClass"
    :data-disabled="dataAttr(isDisabled)"
    :data-has-submenu="dataAttr(hasSubmenu)"
    :data-open="dataAttr(state.isOpen)"
    :data-selected="dataAttr(isSelected)"
    :data-selection-mode="mode === 'none' ? undefined : mode"
    :href="isDisabled ? undefined : props.href"
    :role="role"
    :tabindex="active ? 0 : -1"
    data-slot="menu-item"
    v-on="handlers"
    @click="handleClick"
  >
    <slot v-bind="state" />
  </component>
</template>
