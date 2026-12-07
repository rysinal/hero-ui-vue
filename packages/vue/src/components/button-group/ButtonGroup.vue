<script setup lang="ts">
import { cloneVNode, computed, Fragment, h, isVNode, provide, useSlots, type FunctionalComponent, type VNode } from 'vue'
import { buttonGroupVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import Button from '../button/Button.vue'
import { BUTTON_GROUP_CONTEXT_KEY } from './context'

interface ButtonGroupProps {
  class?: string
  fullWidth?: boolean
  isDisabled?: boolean
  orientation?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'danger-soft' | 'outline' | 'ghost'
}

const props = withDefaults(defineProps<ButtonGroupProps>(), {
  fullWidth: undefined,
  isDisabled: undefined,
  orientation: 'horizontal',
})

const slots = computed(() =>
  buttonGroupVariants({
    orientation: props.orientation,
    fullWidth: props.fullWidth,
  }),
)

provide(BUTTON_GROUP_CONTEXT_KEY, {
  directOnly: true,
  get size() { return props.size },
  get variant() { return props.variant },
  get isDisabled() { return props.isDisabled },
  get fullWidth() { return props.fullWidth },
  get slots() { return slots.value },
})

const groupClass = computed(() => {
  return composeTwClasses(props.class, slots.value.base())
})

const content = useSlots()
function markDirectButton(node: VNode): VNode {
  if (node.type === Button) return cloneVNode(node, { buttonGroupChild: true })
  if (node.type === Fragment && Array.isArray(node.children)) {
    const copy = cloneVNode(node)
    copy.children = node.children.map((child) => isVNode(child) ? markDirectButton(child) : child)
    return copy
  }
  return node
}
const GroupContent: FunctionalComponent = () => h(Fragment, null, content.default?.().map(markDirectButton))
</script>

<template>
  <div
    :aria-disabled="dataAttr(props.isDisabled)"
    :aria-orientation="props.orientation"
    :class="groupClass"
    :data-disabled="dataAttr(props.isDisabled)"
    :data-orientation="props.orientation"
    data-slot="button-group"
    role="group"
  >
    <GroupContent />
  </div>
</template>
