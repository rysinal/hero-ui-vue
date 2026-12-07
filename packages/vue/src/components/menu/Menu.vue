<script setup lang="ts" generic="T extends object = object">
import { computed, nextTick, onMounted, provide, shallowRef, useTemplateRef } from 'vue'
import { menuVariants } from '@rysinal/heroui-vue-styles'
import { useCollectionNavigation } from '../../composables/useCollectionNavigation'
import { composeTwClasses, dataAttr } from '../../utils'
import { MENU_CLOSE_ON_SELECT_KEY, MENU_CONTEXT_KEY, MENU_SELECTION_KEY } from './context'
import { enabledMenuKeys, menuCollectionKey, type MenuKey, type MenuProps, type MenuSelection } from './types'
import { useMenuSelection } from './useMenuSelection'

const props = withDefaults(defineProps<MenuProps<T>>(), {
  shouldCloseOnSelect: undefined,
  shouldFocusWrap: true,
})
const emit = defineEmits<{
  action: [key: MenuKey, value?: object]
  close: []
  selectionChange: [keys: MenuSelection]
  'update:selectedKeys': [keys: MenuSelection]
}>()
defineSlots<{
  default?(props: { isEmpty: boolean, selectedKeys: MenuSelection }): unknown
  item?(props: { item: T }): unknown
  empty?(): unknown
}>()

const root = useTemplateRef<HTMLDivElement>('root')
const mounted = shallowRef(false)
const navigation = useCollectionNavigation({ loop: () => props.shouldFocusWrap, typeaheadTimeout: 1000 })
const entries = computed(() => props.items && Array.from(props.items, (item, index) => ({
  item,
  key: menuCollectionKey(item, index),
})))
const isEmpty = computed(() => mounted.value
  ? navigation.registeredItems.value.size === 0
  : entries.value?.length === 0)
const menuClass = computed(() => composeTwClasses(props.class, menuVariants()))
const disabledKeys = computed(() => new Set(props.disabledKeys))
const selection = useMenuSelection(props, (keys) => {
  emit('update:selectedKeys', keys)
  emit('selectionChange', keys)
}, () => enabledMenuKeys(navigation.registeredItems.value))
const selectedKeys = selection.selectedKeys

provide(MENU_CONTEXT_KEY, {
  navigation,
  disabledKeys,
  reportAction: (key, value) => emit('action', key, value),
  close: () => emit('close'),
})
provide(MENU_SELECTION_KEY, computed(() => selection))
provide(MENU_CLOSE_ON_SELECT_KEY, computed(() => props.shouldCloseOnSelect))

function focusEntry(fallback: 'first' | 'last', preferSelection: boolean) {
  navigation.reset(fallback)
  if (preferSelection && selectedKeys.value !== 'all') {
    const firstSelected = [...selectedKeys.value].find((key) => {
      const item = navigation.registeredItems.value.get(key)
      return item && !item.isDisabled()
    })
    navigation.setActive(firstSelected)
  }
  navigation.focusActive()
}

onMounted(async () => {
  await nextTick()
  mounted.value = true
  if (props.autoFocus && root.value) {
    focusEntry(props.autoFocus === 'last' ? 'last' : 'first', props.autoFocus === true)
    if (navigation.activeKey.value === undefined) root.value.focus()
  }
})

function handleFocus(event: FocusEvent) {
  const element = root.value
  if (!element || event.target !== element || navigation.activeKey.value !== undefined) return
  const fromAfter = event.relatedTarget instanceof Node
    && Boolean(element.compareDocumentPosition(event.relatedTarget) & Node.DOCUMENT_POSITION_FOLLOWING)
  focusEntry(fromAfter ? 'last' : 'first', true)
}

const ownsKeydown = (event: KeyboardEvent) => !event.defaultPrevented
  && event.target instanceof Element && event.target.closest('[role="menu"]') === root.value

function handleSearchSpace(event: KeyboardEvent) {
  if (event.key === ' ' && navigation.hasTypeahead() && ownsKeydown(event)) navigation.onKeydown(event)
}

function handleKeydown(event: KeyboardEvent) {
  if (!ownsKeydown(event)) return
  const modifier = event.ctrlKey || event.metaKey
  if (modifier && event.key.toLowerCase() === 'a' && selection.mode.value === 'multiple') {
    event.preventDefault()
    selection.selectAll()
    return
  }
  // 左右键留给弹层的子菜单；独立菜单只沿纵向移动。
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === ' ') return
  const previous = navigation.activeKey.value
  navigation.onKeydown(event)
  const next = navigation.activeKey.value
  const extendsRange = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'].includes(event.key)
    || (modifier && ['Home', 'End'].includes(event.key))
  if (next !== undefined && next !== previous && event.shiftKey && extendsRange) selection.extend(next)
}
</script>

<template>
  <div
    ref="root"
    :class="menuClass"
    :data-empty="dataAttr(isEmpty)"
    :tabindex="navigation.activeKey.value === undefined ? 0 : -1"
    data-slot="menu"
    role="menu"
    @focus="handleFocus"
    @keydown="handleKeydown"
    @keydown.capture="handleSearchSpace"
  >
    <template v-if="entries && $slots.item">
      <template v-for="entry in entries" :key="entry.key">
        <slot name="item" :item="entry.item" />
      </template>
    </template>
    <slot v-else :is-empty="isEmpty" :selected-keys="selectedKeys" />
    <div v-if="isEmpty && $slots.empty" class="contents" role="menuitem">
      <slot name="empty" />
    </div>
  </div>
</template>
