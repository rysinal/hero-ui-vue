<template>
  <div class="flex w-full max-w-[280px] flex-col gap-4">
    <TextField is-disabled default-value="name@email.com" name="email">
      <Label>Email address</Label>
      <InputGroup>
        <InputGroup.Prefix><GroupIcon name="envelope" class="text-muted" /></InputGroup.Prefix>
        <InputGroup.Input />
      </InputGroup>
    </TextField>
    <TextField is-disabled default-value="10" name="price">
      <Label>Set a price</Label>
      <InputGroup>
        <InputGroup.Prefix>$</InputGroup.Prefix>
        <InputGroup.Input type="number" />
        <InputGroup.Suffix>USD</InputGroup.Suffix>
      </InputGroup>

    </TextField>
  </div>
</template>

<script setup lang="ts">
import { InputGroup, Label, TextField } from '@rysinal/heroui-vue'
import GroupIcon from './input-group-icons.vue'
</script>
