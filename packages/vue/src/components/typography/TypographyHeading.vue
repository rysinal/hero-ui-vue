<script setup lang="ts">
import Typography from './Typography.vue'
import type { TypographyHeadingProps } from './types'

const { level = 1, ...styles } = defineProps<TypographyHeadingProps>()
</script>

<template>
  <Typography v-bind="styles" :type="`h${level}`"><slot /></Typography>
</template>
