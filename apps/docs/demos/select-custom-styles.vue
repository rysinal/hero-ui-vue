<script setup lang="ts">
import { Label, ListBox, Select } from '@rysinal/heroui-vue'

const itemClass = 'rounded-lg! data-[focus=true]:bg-[color:var(--color-accent)]/10! data-[selected=true]:text-[color:var(--color-foreground)]!'
</script>

<template>
  <Select class="w-56" placeholder="Pick a plan" variant="secondary">
    <Label class="font-medium! text-[color:var(--color-foreground)]!">Plan</Label>
    <Select.Trigger class="rounded-xl!">
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover class="rounded-xl! border border-[color:var(--color-border)] bg-[color:var(--color-surface)]! p-1! shadow-lg!">
      <ListBox>
        <ListBox.Item :class="itemClass" id="free" text-value="Free">Free<ListBox.ItemIndicator /></ListBox.Item>
        <ListBox.Item :class="itemClass" id="pro" text-value="Pro">Pro<ListBox.ItemIndicator /></ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
