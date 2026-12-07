<template>
  <div class="flex items-center gap-3">
    <Kbd class="rounded-lg bg-accent-soft! px-2.5! text-accent-soft-foreground!">
      <Kbd.Abbr key-value="command" />
      <Kbd.Content>K</Kbd.Content>
    </Kbd>
    <Kbd class="rounded-lg bg-default px-2.5! text-muted">
      <Kbd.Abbr key-value="shift" />
      <Kbd.Content>P</Kbd.Content>
    </Kbd>
  </div>
</template>

<script setup lang="ts">
import { Kbd } from '@rysinal/heroui-vue'
</script>
