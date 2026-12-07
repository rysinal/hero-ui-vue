<script setup lang="ts">
import Typography from './Typography.vue'
import type { TypographyParagraphProps } from './types'

const { size = 'base', ...styles } = defineProps<TypographyParagraphProps>()
</script>

<template>
  <Typography v-bind="styles" :type="size === 'base' ? 'body' : `body-${size}`"><slot /></Typography>
</template>
