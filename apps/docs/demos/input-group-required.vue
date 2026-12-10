<template>
  <div class="flex w-full max-w-[280px] flex-col gap-4">
    <TextField is-required name="email">
      <Label>Email address</Label>
      <InputGroup>
        <InputGroup.Prefix><GroupIcon name="envelope" class="text-muted" /></InputGroup.Prefix>
        <InputGroup.Input placeholder="name@email.com" />
      </InputGroup>
    </TextField>
    <TextField is-required name="price">
      <Label>Set a price</Label>
      <InputGroup>
        <InputGroup.Prefix>$</InputGroup.Prefix>
        <InputGroup.Input placeholder="0" type="number" />
        <InputGroup.Suffix>USD</InputGroup.Suffix>
      </InputGroup>
      <Description>What customers would pay</Description>
    </TextField>
  </div>
</template>

<script setup lang="ts">
import { Description, InputGroup, Label, TextField } from '@rysinal/heroui-vue'
import GroupIcon from './input-group-icons.vue'
</script>
