<template>
  <ProgressBar aria-label="Upload progress" class="w-64! max-w-full" :value="45">
    <Label class="font-medium text-foreground">Uploading resume.pdf</Label>
    <ProgressBar.Output class="text-xs! text-muted tabular-nums" />
    <ProgressBar.Track class="rounded-full bg-default">
      <ProgressBar.Fill class="rounded-full bg-accent" />
    </ProgressBar.Track>
  </ProgressBar>
</template>

<script setup lang="ts">
import { Label, ProgressBar } from '@rysinal/heroui-vue'
</script>
