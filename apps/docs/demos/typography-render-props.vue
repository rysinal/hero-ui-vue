<script setup lang="ts">
import { Typography } from '@rysinal/heroui-vue'
</script>

<template>
  <div class="vp-raw flex max-w-xl flex-col gap-4">
    <Typography as="h2" type="h1">H1 visual style, h2 semantic element</Typography>
    <Typography as-child>
      <span>Use a different element while keeping the HeroUI styles and attributes.</span>
    </Typography>
  </div>
</template>
