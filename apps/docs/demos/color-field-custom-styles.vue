<template>
  <ColorField v-model="color" class="w-full max-w-xs gap-1.5!" name="accent-color">
    <Label class="font-medium text-foreground">Accent color</Label>
    <Description>Applied to buttons, links, and focus rings.</Description>
    <ColorField.Group class="rounded-xl! bg-default! shadow-none! focus-within:ring-2! focus-within:ring-accent/15!" variant="secondary">
      <ColorField.Prefix>
        <ColorSwatch class="rounded-md!" :color="color ?? undefined" size="xs" />
      </ColorField.Prefix>
      <ColorField.Input class="font-mono text-sm text-foreground! placeholder:text-muted!" />
    </ColorField.Group>
  </ColorField>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import { ColorField, ColorSwatch, Description, Label, parseColor, type Color } from '@rysinal/heroui-vue'

const color = shallowRef<Color | null>(parseColor('#6366F1'))
</script>
