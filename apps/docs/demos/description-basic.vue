<template>
  <div class="flex w-64 max-w-full flex-col gap-1">
    <Label for="description-demo-email">Email</Label>
    <Input
      id="description-demo-email"
      aria-describedby="description-demo-email-hint"
      placeholder="you@example.com"
      type="email"
    />
    <Description id="description-demo-email-hint">
      We'll never share your email with anyone else.
    </Description>
  </div>
</template>

<script setup lang="ts">
import { Description, Input, Label } from '@rysinal/heroui-vue'
</script>
