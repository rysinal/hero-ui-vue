<script setup lang="ts">
import { computed, inject } from 'vue'
import { separatorVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import { SEPARATOR_CONTEXT_KEY, type SeparatorOrientation } from './context'

interface SeparatorProps {
  /** Element to render as the root. React exposes this as `render`. */
  as?: string
  class?: string
  isDecorative?: boolean
  orientation?: SeparatorOrientation
  variant?: 'default' | 'secondary' | 'tertiary'
}

const props = withDefaults(defineProps<SeparatorProps>(), {
  as: 'div',
  orientation: undefined,
})

const context = inject(SEPARATOR_CONTEXT_KEY, null)

// Void elements (hr/br/…) cannot carry children. Rendering a <slot> into one
// makes the client vnode have a child the server never emitted for the void tag,
// which trips hydration. Only render the slot for elements that accept content.
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])
const isVoidTag = computed(() => VOID_TAGS.has(props.as))

// An explicit prop always wins; otherwise follow an ancestor such as Toolbar,
// which imposes the axis crossing its own.
const finalOrientation = computed<SeparatorOrientation>(
  () => props.orientation ?? context?.orientation.value ?? 'horizontal',
)

const separatorClass = computed(() => {
  const styles = separatorVariants({
    orientation: finalOrientation.value,
    variant: props.variant,
  })

  return composeTwClasses(props.class, styles)
})

// Void elements (hr/br/…) cannot carry children. We render two branches rather
// than a v-if on the child: a v-if="false" slot still emits an empty comment
// node, which would become a child of the void tag on the client while SSR
// emitted none and reintroduce the hydration mismatch. The void branch must
// therefore have no children vnode at all. (Keep this note out of <template>:
// a comment there becomes a real root node.)
const separatorAttrs = computed(() => ({
  'aria-hidden': props.isDecorative || undefined,
  'aria-orientation': props.isDecorative ? undefined : finalOrientation.value,
  class: separatorClass.value,
  'data-orientation': finalOrientation.value,
  'data-slot': 'separator',
  role: props.isDecorative ? 'presentation' : 'separator',
}))
</script>

<template>
  <component :is="props.as" v-if="isVoidTag" v-bind="separatorAttrs" />
  <component :is="props.as" v-else v-bind="separatorAttrs">
    <slot />
  </component>
</template>
