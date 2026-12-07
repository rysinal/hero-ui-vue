<template>
  <TextField v-model="handle" class="w-64 max-w-full" :is-invalid="handle.length > 0 && handle.length < 3">
    <Label>Handle</Label>
    <Input class="font-mono" placeholder="min. 3 characters" />
    <FieldError class="font-medium">Handle must be at least 3 characters</FieldError>
  </TextField>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { FieldError, Input, Label, TextField } from '@rysinal/heroui-vue'

const handle = ref('jr')
</script>
