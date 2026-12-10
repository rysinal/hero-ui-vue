<template>
  <div class="w-full max-w-md">
    <div class="space-y-1">
      <h4 class="text-base font-medium">HeroUI v3 Components</h4>
      <p class="text-sm text-muted">Beautiful, fast and modern Vue UI library.</p>
    </div>
    <Separator as="hr" class="my-4" data-custom="foo" />
    <div class="flex h-5 items-center gap-4 text-sm">
      <span>Blog</span>
      <Separator as="span" data-custom="foo" orientation="vertical" />
      <span>Docs</span>
      <Separator as="span" data-custom="foo" orientation="vertical" />
      <span>Source</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Separator } from '@rysinal/heroui-vue'
</script>
