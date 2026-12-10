<template>
  <div class="w-full max-w-md">
    <div class="space-y-1">
      <h4 class="text-base font-medium">HeroUI v3 Components</h4>
      <p class="text-sm text-muted">Beautiful, fast and modern Vue UI library.</p>
    </div>
    <Separator class="my-4" />
    <div class="flex h-5 items-center gap-4 text-sm">
      <span>Blog</span>
      <Separator orientation="vertical" />
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Source</span>
    </div>
  </div>
</template>

<script setup>
import { Separator } from '@rysinal/heroui-vue'
</script>
