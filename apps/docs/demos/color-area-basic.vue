<template>
  <ColorArea v-bind="$attrs" default-value="rgb(116, 52, 255)">
    <ColorArea.Thumb />
  </ColorArea>
</template>

<script setup lang="ts">
import { ColorArea } from '@rysinal/heroui-vue'
</script>
