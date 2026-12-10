<template>
  <TextField v-model="value" class="w-64 max-w-full" :is-invalid="value.length > 0 && value.length < 3">
    <Label>Username</Label>
    <Input placeholder="Enter username" />
    <FieldError>Username must be at least 3 characters</FieldError>
  </TextField>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { FieldError, Input, Label, TextField } from '@rysinal/heroui-vue'

const value = ref('jr')
</script>
