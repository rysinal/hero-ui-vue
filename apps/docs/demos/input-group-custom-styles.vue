<template>
  <TextField class="w-full max-w-xs" name="email">
    <Label>Work email</Label>
    <InputGroup class="rounded-xl! border-border/80! bg-default! shadow-sm!">
      <InputGroup.Prefix><Mail :size="16" class="text-muted" /></InputGroup.Prefix>
      <InputGroup.Input placeholder="you@company.com" />
    </InputGroup>
  </TextField>
</template>

<script setup lang="ts">
import { Mail } from '@lucide/vue'
import { InputGroup, Label, TextField } from '@rysinal/heroui-vue'
</script>
