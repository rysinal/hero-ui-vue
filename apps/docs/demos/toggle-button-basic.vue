<script setup lang="ts">
import { ToggleButton } from '@rysinal/heroui-vue'
import HeartIcon from './toggle-button-heart-icon.vue'
</script>

<template>
  <ToggleButton v-bind="$attrs">
    <HeartIcon />
    Like
  </ToggleButton>
</template>
