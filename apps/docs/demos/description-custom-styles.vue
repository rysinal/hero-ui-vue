<template>
  <div class="flex w-64 max-w-full flex-col gap-1">
    <Label for="workspace-slug">Workspace URL</Label>
    <Input id="workspace-slug" aria-describedby="workspace-slug-hint" placeholder="acme" />
    <Description id="workspace-slug-hint" class="leading-relaxed! tracking-wide">Lowercase letters and hyphens only. Used in app.heroui.com/acme</Description>
  </div>
</template>

<script setup lang="ts">
import { Description, Input, Label } from '@rysinal/heroui-vue'
</script>
