<template>
  <ColorArea color-space="rgb" data-custom="area" default-value="rgb(116, 52, 255)" x-channel="red" y-channel="green">
    <ColorArea.Thumb data-custom="thumb" />
  </ColorArea>
</template>

<script setup lang="ts">
import { ColorArea } from '@rysinal/heroui-vue'
</script>
