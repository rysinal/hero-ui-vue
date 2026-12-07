<template>
  <DateField class="w-64 max-w-full" name="due-date">
    <Label>Due date</Label>
    <DateField.Group
      class="rounded-xl! border! border-border/80! bg-default! shadow-sm!"
      variant="secondary"
    >
      <DateField.Input v-slot="{ segments }">
        <DateField.Segment v-for="(segment, index) in segments" :key="index" :segment="segment" />
      </DateField.Input>
    </DateField.Group>
  </DateField>
</template>

<script setup lang="ts">
import { DateField, Label } from '@rysinal/heroui-vue'
</script>
