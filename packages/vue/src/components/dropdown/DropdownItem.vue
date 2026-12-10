<script setup lang="ts">
import { computed, inject, onMounted, provide, ref, shallowRef, useAttrs, watch } from 'vue'
import { DropdownMenuItem, DropdownMenuSubTrigger } from 'radix-vue'
import { menuItemVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import { MENU_ITEM_CONTEXT_KEY } from '../menu/context'
import { MENU_SLOT_IDS_KEY } from '../menu/slotIds'
import { LABEL_TEXT_ONLY_KEY } from '../label/context'
import {
  DROPDOWN_CONTEXT_KEY,
  DROPDOWN_MENU_ACTION_KEY,
  DROPDOWN_SECTION_SELECTION_KEY,
  DROPDOWN_SUBMENU_KEY,
  type DropdownKey,
} from './context'

defineOptions({ inheritAttrs: false })
interface DropdownItemProps {
  class?: string
  /** Identifies the item for selection. */
  value?: DropdownKey
  variant?: 'default' | 'danger'
  isDisabled?: boolean
  textValue?: string
}

const props = withDefaults(defineProps<DropdownItemProps>(), {
  isDisabled: false,
  value: undefined,
  variant: 'default',
})

const emit = defineEmits<{
  action: [value: DropdownKey | undefined]
}>()

const dropdown = inject(DROPDOWN_CONTEXT_KEY, null)
const section = inject(DROPDOWN_SECTION_SELECTION_KEY, null)
const menuAction = inject(DROPDOWN_MENU_ACTION_KEY, null)
const selection = computed(() => section?.value ?? dropdown)
const attrs = useAttrs()
const label = shallowRef<string>()
const description = shallowRef<string>()
const keyboard = shallowRef<string>()
provide(MENU_SLOT_IDS_KEY, { label, description, keyboard })
provide(LABEL_TEXT_ONLY_KEY, 'composed')
const labelledBy = () => (attrs['aria-labelledby'] as string | undefined)
  ?? (attrs['aria-label'] ? undefined : label.value)
const describedBy = () => [attrs['aria-describedby'], description.value, keyboard.value].filter(Boolean).join(' ') || undefined
// A SubmenuTrigger marks its child item, which must render as the sub trigger
// rather than a plain item so radix wires up the nested menu.
const hasSubmenu = inject(DROPDOWN_SUBMENU_KEY, false)

const slots = computed(() => menuItemVariants({ variant: props.variant }))
const isSelected = computed(
  () => !hasSubmenu && props.value !== undefined && (selection.value?.selectedKeys.value.includes(props.value) ?? false),
)

provide(MENU_ITEM_CONTEXT_KEY, {
  hasSubmenu: computed(() => hasSubmenu),
  isSelected,
  slots,
})

const itemClass = computed(() => composeTwClasses(props.class, slots.value.item()))
const selectionMode = computed(() => selection.value?.selectionMode.value ?? 'none')
// radix renders every item as menuitem; in a selection menu it must expose the
// checkable menu roles (React Aria derives the role from the menu's mode).
// Only include the keys when applicable, since an explicit undefined role would
// wipe radix's default menuitem during its internal attrs spread.
const selectionAttrs = computed(() => {
  if (hasSubmenu || selectionMode.value === 'none') return {}
  return {
    'aria-checked': isSelected.value,
    role: selectionMode.value === 'single' ? 'menuitemradio' : 'menuitemcheckbox',
  }
})

// radix writes data-disabled="" onto its own root, but menu-item.css matches
// [data-disabled="true"]. Overwrite the value once the element exists.
const itemRef = ref<HTMLElement | { $el?: HTMLElement } | null>(null)

const syncDisabledAttr = () => {
  const target = itemRef.value
  const element = target instanceof HTMLElement ? target : (target?.$el ?? null)
  if (!element) return

  if (props.isDisabled) element.setAttribute('data-disabled', 'true')
  else element.removeAttribute('data-disabled')
}

onMounted(syncDisabledAttr)
watch(() => props.isDisabled, syncDisabledAttr)

const handleSelect = (event: Event) => {
  if (props.value !== undefined && selectionMode.value !== 'none') {
    // Keep a selectable menu open while the user picks values.
    event.preventDefault()
    selection.value?.toggleKey(props.value)
  }
  emit('action', props.value)
  menuAction?.(props.value)
  dropdown?.reportAction(props.value)
}
</script>

<template>
  <component
    :is="hasSubmenu ? DropdownMenuSubTrigger : DropdownMenuItem"
    ref="itemRef"
    v-bind="{ ...attrs, ...selectionAttrs }"
    :aria-labelledby="labelledBy()"
    :aria-describedby="describedBy()"
    :class="itemClass"
    :data-has-submenu="dataAttr(hasSubmenu)"
    :data-selected="dataAttr(isSelected)"
    :data-selection-mode="selectionMode"
    :disabled="props.isDisabled"
    :text-value="props.textValue"
    data-slot="menu-item"
    @select="handleSelect"
  >
    <slot :has-submenu="hasSubmenu" :is-selected="isSelected" />
  </component>
</template>
