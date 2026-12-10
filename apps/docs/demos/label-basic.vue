<template>
  <div class="flex w-64 max-w-full flex-col gap-1">
    <Label for="label-demo-name">Name</Label>
    <Input id="label-demo-name" placeholder="Enter your name" type="text" />
  </div>
</template>

<script setup lang="ts">
import { Input, Label } from '@rysinal/heroui-vue'
</script>
