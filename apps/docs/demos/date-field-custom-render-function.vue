<template>
  <DateField class="w-[256px]" data-custom="date-field" name="date">
    <Label data-custom="date-field-label">Date</Label>
    <DateField.Group data-custom="date-field-group">
      <DateField.Input v-slot="{ segments }" data-custom="date-field-input">
        <DateField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
      </DateField.Input>
    </DateField.Group>
  </DateField>
</template>

<script setup lang="ts">
import { DateField, Label } from '@rysinal/heroui-vue'
</script>
