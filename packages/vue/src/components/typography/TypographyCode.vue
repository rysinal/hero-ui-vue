<script setup lang="ts">
import Typography from './Typography.vue'
import type { TypographyProps } from './types'

const props = defineProps<Omit<TypographyProps, 'type'>>()
</script>

<template>
  <Typography v-bind="props" type="code"><slot /></Typography>
</template>
