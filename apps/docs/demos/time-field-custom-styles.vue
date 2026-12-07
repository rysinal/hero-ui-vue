<template>
  <TimeField class="w-full max-w-48 gap-1.5!" name="reminder">
    <Label class="font-medium text-foreground">Reminder time</Label>
    <Description>Daily check-in notification.</Description>
    <TimeField.Group class="rounded-xl! border! border-border/80! bg-surface! px-2 py-1 shadow-sm! ring-1! ring-accent/5! focus-within:border-accent/25! focus-within:ring-2! focus-within:ring-accent/15!">
      <TimeField.Input v-slot="{ segments }">
        <TimeField.Segment
          v-for="(segment, index) in segments"
          :key="index"
          :segment="segment"
          class="text-foreground!"
        />
      </TimeField.Input>
    </TimeField.Group>
  </TimeField>
</template>

<script setup lang="ts">
import { Description, Label, TimeField } from '@rysinal/heroui-vue'
</script>
