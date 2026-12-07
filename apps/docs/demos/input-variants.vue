<template>
  <div class="flex w-[240px] max-w-full flex-col gap-2">
    <Input full-width placeholder="Primary input" variant="primary" />
    <Input full-width placeholder="Secondary input" variant="secondary" />
  </div>
</template>

<script setup lang="ts">
import { Input } from '@rysinal/heroui-vue'
</script>
