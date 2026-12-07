<template>
  <NumberField class="w-full max-w-48" :default-value="2" :min-value="1" name="guests" variant="secondary">
    <Label>Guests</Label>
    <NumberField.Group class="rounded-xl! bg-default!">
      <NumberField.DecrementButton class="text-muted! hover:text-foreground!" />
      <NumberField.Input class="text-center! tabular-nums" />
      <NumberField.IncrementButton class="text-muted! hover:text-foreground!" />
    </NumberField.Group>
  </NumberField>
</template>

<script setup lang="ts">
import { Label, NumberField } from '@rysinal/heroui-vue'
</script>
