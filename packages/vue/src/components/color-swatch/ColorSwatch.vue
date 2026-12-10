<script setup lang="ts">
import { computed, inject } from 'vue'
import { colorSwatchVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, toColor, type Color } from '../../utils'
import { COLOR_PICKER_CONTEXT_KEY } from '../color-picker/context'

interface ColorSwatchProps {
  class?: string
  /** The colour to show, as a CSS string or a Color. */
  color?: string | Color
  shape?: 'circle' | 'square'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
}

const props = withDefaults(defineProps<ColorSwatchProps>(), {
  shape: 'circle',
  size: 'md',
})

const picker = inject(COLOR_PICKER_CONTEXT_KEY, null)
const transparent = toColor('rgba(0, 0, 0, 0)')
const resolved = computed(() => props.color === undefined ? picker?.value.value ?? transparent : toColor(props.color))
const swatchClass = computed(() =>
  composeTwClasses(props.class, colorSwatchVariants({ shape: props.shape, size: props.size })),
)

// color-swatch.css paints from this variable.
const swatchStyle = computed(() => ({
  '--color-swatch-current': resolved.value.toString('css'),
}))
</script>

<template>
  <div
    :aria-label="resolved.toString('css')"
    :class="swatchClass"
    :style="swatchStyle"
    data-slot="color-swatch"
    role="img"
  >
    <slot />
  </div>
</template>
