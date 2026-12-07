<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from 'radix-vue'
import { typographyVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import type { TypographyProps } from './types'

const props = withDefaults(defineProps<TypographyProps>(), { type: 'body' })
const element = computed(() => props.as ?? (props.type.startsWith('body') ? 'p' : props.type))
const typographyClass = computed(() => composeTwClasses(props.class, typographyVariants({
  align: props.align,
  color: props.color,
  truncate: props.truncate,
  type: props.type,
  weight: props.weight,
}).base()))
</script>

<template>
  <Primitive :as="element" :as-child="props.asChild" :class="typographyClass" data-slot="typography" :data-type="props.type">
    <slot />
  </Primitive>
</template>
