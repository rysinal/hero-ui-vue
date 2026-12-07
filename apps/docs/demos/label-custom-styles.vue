<template>
  <div class="flex flex-col gap-1.5">
    <Label for="repo" class="text-xs! font-semibold! tracking-wide text-accent! uppercase">Repository</Label>
    <Input id="repo" class="w-64 max-w-full" placeholder="heroui/react" />
  </div>
</template>

<script setup lang="ts">
import { Input, Label } from '@rysinal/heroui-vue'
</script>
