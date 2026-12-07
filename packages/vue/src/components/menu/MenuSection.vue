<script setup lang="ts" generic="T extends object = object">
import { computed, inject, provide, shallowRef, useAttrs, useTemplateRef } from 'vue'
import { menuSectionVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import { MENU_CLOSE_ON_SELECT_KEY, MENU_CONTEXT_KEY, MENU_SELECTION_KEY } from './context'
import { MENU_SLOT_IDS_KEY } from './slotIds'
import { enabledMenuKeys, menuCollectionKey, type MenuSectionProps, type MenuSelection } from './types'
import { useMenuSelection } from './useMenuSelection'

const props = withDefaults(defineProps<MenuSectionProps<T>>(), { shouldCloseOnSelect: undefined })
const emit = defineEmits<{
  selectionChange: [keys: MenuSelection]
  'update:selectedKeys': [keys: MenuSelection]
}>()
defineSlots<{
  default?(props: { selectedKeys?: MenuSelection }): unknown
  item?(props: { item: T }): unknown
}>()

const attrs = useAttrs()
const menu = inject(MENU_CONTEXT_KEY, null)
const parentSelection = inject(MENU_SELECTION_KEY, null)
const parentCloseOnSelect = inject(MENU_CLOSE_ON_SELECT_KEY, null)
const section = useTemplateRef<HTMLElement>('section')
const header = shallowRef<string>()
const entries = computed(() => props.items && Array.from(props.items, (item, index) => ({
  item,
  key: menuCollectionKey(item, index),
})))
const sectionClass = computed(() => composeTwClasses(props.class, menuSectionVariants()))

const ownSelection = useMenuSelection(props, (keys) => {
  emit('update:selectedKeys', keys)
  emit('selectionChange', keys)
}, () => menu && section.value ? enabledMenuKeys(menu.navigation.registeredItems.value, section.value) : [])
const selection = computed(() => props.selectionMode === undefined ? parentSelection?.value : ownSelection)
const selectedKeys = computed(() => selection.value?.selectedKeys.value)
const labelledBy = () => attrs['aria-labelledby'] as string | undefined
  ?? (attrs['aria-label'] ? undefined : header.value)

provide(MENU_SLOT_IDS_KEY, { header })
provide(MENU_SELECTION_KEY, selection)
provide(MENU_CLOSE_ON_SELECT_KEY, computed(() => props.shouldCloseOnSelect ?? parentCloseOnSelect?.value))
</script>

<template>
  <section ref="section" :class="sectionClass" :aria-labelledby="labelledBy()" data-slot="menu-section" role="group">
    <slot :selected-keys="selectedKeys" />
    <template v-if="entries && $slots.item">
      <template v-for="entry in entries" :key="entry.key">
        <slot name="item" :item="entry.item" />
      </template>
    </template>
  </section>
</template>
