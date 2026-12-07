<script setup lang="ts">
import { computed, inject, onMounted, provide, ref, watch } from 'vue'
import { DropdownMenuItem, DropdownMenuSubTrigger } from 'radix-vue'
import { menuItemVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import { MENU_ITEM_CONTEXT_KEY } from '../menu/context'
import {
  DROPDOWN_CONTEXT_KEY,
  DROPDOWN_SUBMENU_KEY,
  type DropdownKey,
} from './context'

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
// A SubmenuTrigger marks its child item, which must render as the sub trigger
// rather than a plain item so radix wires up the nested menu.
const hasSubmenu = inject(DROPDOWN_SUBMENU_KEY, false)

const slots = computed(() => menuItemVariants({ variant: props.variant }))
const isSelected = computed(
  () => props.value !== undefined && (dropdown?.selectedKeys.value.includes(props.value) ?? false),
)

provide(MENU_ITEM_CONTEXT_KEY, {
  hasSubmenu: computed(() => hasSubmenu),
  isSelected,
  slots,
})

const itemClass = computed(() => composeTwClasses(props.class, slots.value.item()))
const selectionMode = computed(() => dropdown?.selectionMode.value ?? 'none')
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
    dropdown?.toggleKey(props.value)
  }
  emit('action', props.value)
  dropdown?.reportAction(props.value)
}
</script>

<template>
  <component
    :is="hasSubmenu ? DropdownMenuSubTrigger : DropdownMenuItem"
    ref="itemRef"
    v-bind="selectionAttrs"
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
