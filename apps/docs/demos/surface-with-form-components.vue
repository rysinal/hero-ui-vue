<template>
  <Surface class="flex w-80 max-w-full flex-col gap-4 rounded-3xl p-6" variant="default">
    <Input aria-label="Input with secondary variant" placeholder="Input with secondary variant" variant="secondary" />
    <Textarea aria-label="TextArea with secondary variant" placeholder="TextArea with secondary variant" variant="secondary" />
  </Surface>
</template>

<script setup lang="ts">
import { Input, Surface, Textarea } from '@rysinal/heroui-vue'
</script>
