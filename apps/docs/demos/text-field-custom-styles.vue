<template>
  <TextField class="w-full max-w-64 gap-1.5!" name="email" type="email">
    <Label class="font-medium text-neutral-800! dark:text-neutral-100!">Email</Label>
    <Input
      class="rounded-xl! border-border/80! bg-surface! text-sm! text-neutral-800! shadow-sm! ring-1 ring-black/5 placeholder:text-neutral-400! focus-visible:ring-2 focus-visible:ring-neutral-400/25 dark:text-neutral-100! dark:ring-white/10 dark:placeholder:text-neutral-500! dark:focus-visible:ring-neutral-500/30"
      placeholder="you@email.com"
    />
  </TextField>
</template>

<script setup lang="ts">
import { Input, Label, TextField } from '@rysinal/heroui-vue'
</script>
