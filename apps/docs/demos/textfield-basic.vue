<template>
  <TextField v-bind="$attrs" class="w-full max-w-64" name="email" type="email">
    <Label>Email</Label>
    <Input placeholder="Enter your email" />
  </TextField>
</template>

<script setup lang="ts">
import { Input, Label, TextField } from '@rysinal/heroui-vue'
</script>
