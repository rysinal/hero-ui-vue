<script setup lang="ts">
import { computed } from 'vue'
import { typographyVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'

const props = defineProps<{ class?: string }>()
const proseClass = computed(() => composeTwClasses(props.class, typographyVariants().prose()))
</script>

<template>
  <div :class="proseClass" data-slot="prose"><slot /></div>
</template>
