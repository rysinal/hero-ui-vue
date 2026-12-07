<template>
  <div class="flex flex-wrap gap-2">
    <ColorSwatch v-bind="$attrs" aria-label="Blue" color="#0485F7" />
    <ColorSwatch v-bind="$attrs" aria-label="Red" color="#EF4444" />
    <ColorSwatch v-bind="$attrs" aria-label="Amber" color="#F59E0B" />
    <ColorSwatch v-bind="$attrs" aria-label="Green" color="#10B981" />
    <ColorSwatch v-bind="$attrs" aria-label="Fuchsia" color="#D946EF" />
  </div>
</template>

<script setup lang="ts">
import { ColorSwatch } from '@rysinal/heroui-vue'
</script>
