<template>
  <Tooltip :delay="0">
    <Button variant="secondary">Share link</Button>
    <Tooltip.Content class="rounded-lg! border border-border/80 bg-surface! px-2.5! py-1! text-xs text-foreground shadow-sm!">
      <p>Copied to clipboard</p>
    </Tooltip.Content>
  </Tooltip>
</template>

<script setup lang="ts">
import { Button, Tooltip } from '@rysinal/heroui-vue'
</script>
