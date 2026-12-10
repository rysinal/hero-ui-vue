<template>
  <div class="flex w-full max-w-[280px] flex-col gap-4">
    <TextField is-invalid is-required name="email">
      <Label>Email address</Label>
      <InputGroup>
        <InputGroup.Prefix><GroupIcon name="envelope" class="text-muted" /></InputGroup.Prefix>
        <InputGroup.Input placeholder="name@email.com" />
      </InputGroup>
      <FieldError>Please enter a valid email address</FieldError>
    </TextField>
    <TextField is-invalid is-required name="price">
      <Label>Set a price</Label>
      <InputGroup>
        <InputGroup.Prefix>$</InputGroup.Prefix>
        <InputGroup.Input placeholder="0" type="number" />
        <InputGroup.Suffix>USD</InputGroup.Suffix>
      </InputGroup>
      <FieldError>Price must be greater than 0</FieldError>
    </TextField>
  </div>
</template>

<script setup lang="ts">
import { FieldError, InputGroup, Label, TextField } from '@rysinal/heroui-vue'
import GroupIcon from './input-group-icons.vue'
</script>
