<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from '@rysinal/heroui-vue'

const frameworks = ['React', 'Vue', 'Svelte']
const itemClass = 'rounded-lg! data-[focus=true]:bg-[color:var(--color-muted)]/70! data-[selected=true]:font-medium! data-[selected=true]:text-[color:var(--color-foreground)]!'
</script>

<template>
  <ComboBox class="w-64 gap-1.5!">
    <Label class="font-medium! text-neutral-800! dark:text-neutral-100!">Framework</Label>
    <ComboBox.InputGroup class="rounded-xl border border-[color:var(--color-border)]/80 bg-[color:var(--color-surface)] shadow-sm ring-1 ring-black/5 transition-[box-shadow,border-color] focus-within:ring-2 focus-within:ring-neutral-400/25 dark:ring-white/10 dark:focus-within:ring-neutral-500/30">
      <Input placeholder="Search..." />
      <ComboBox.Trigger class="text-[color:var(--color-muted)]!" />
    </ComboBox.InputGroup>
    <ComboBox.Popover class="rounded-xl! border border-[color:var(--color-border)]/80 bg-[color:var(--color-surface)]! p-1! shadow-lg! ring-1 ring-black/5 dark:ring-white/10">
      <ListBox>
        <ListBox.Item v-for="label in frameworks" :id="label.toLowerCase()" :key="label" :class="itemClass" :text-value="label">
          {{ label }}<ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
</template>
