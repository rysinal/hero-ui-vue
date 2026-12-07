<script setup lang="ts">
import { cloneVNode, computed, Fragment, h, provide, useSlots, type Component, type FunctionalComponent, type VNode } from 'vue'
import { breadcrumbsVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import BreadcrumbsItem from './BreadcrumbsItem.vue'
import { BREADCRUMBS_CONTEXT_KEY } from './context'

interface BreadcrumbsProps {
  /** Element to render as the root. React exposes this as `render`. */
  as?: string | Component
  class?: string
  disabled?: boolean
  isDisabled?: boolean
  separator?: 'chevron' | 'slash'
}

const props = withDefaults(defineProps<BreadcrumbsProps>(), {
  disabled: undefined,
  isDisabled: undefined,
  separator: 'chevron',
})

const slots = computed(() => breadcrumbsVariants())
const vueSlots = useSlots()
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled)
const breadcrumbsClass = computed(() => composeTwClasses(props.class, slots.value.base()))

const flattenItems = (nodes: VNode[]): VNode[] => nodes.flatMap((node) =>
  node.type === Fragment && Array.isArray(node.children) ? flattenItems(node.children as VNode[]) : [node],
)
const explicitCurrent = (node: VNode) => node.props?.isCurrent ?? node.props?.['is-current']
const Items: FunctionalComponent = () => {
  const nodes = flattenItems(vueSlots.default?.() ?? [])
  const items = nodes.filter((node) => node.type === BreadcrumbsItem)
  const defaultCurrent = items.some((node) => [true, ''].includes(explicitCurrent(node))) ? undefined : items.at(-1)

  return h(Fragment, null, nodes.map((node) =>
    node.type === BreadcrumbsItem && explicitCurrent(node) === undefined
      ? cloneVNode(node, { isCurrent: node === defaultCurrent })
      : node,
  ))
}

provide(BREADCRUMBS_CONTEXT_KEY, {
  isDisabled: finalIsDisabled,
  separator: computed(() => props.separator),
  separatorSlot: vueSlots.separator,
  slots: slots.value,
})
</script>

<template>
  <nav aria-label="Breadcrumbs">
    <component
      :is="props.as ?? 'ol'"
      :class="breadcrumbsClass"
      :data-disabled="dataAttr(finalIsDisabled)"
      data-slot="breadcrumbs"
    >
      <Items />
    </component>
  </nav>
</template>
