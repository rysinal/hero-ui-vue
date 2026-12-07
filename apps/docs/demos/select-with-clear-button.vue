<script setup lang="ts">
import { Label, ListBox, Select } from '@rysinal/heroui-vue'

const states = [
  ['florida', 'Florida'], ['delaware', 'Delaware'], ['california', 'California'],
  ['texas', 'Texas'], ['new-york', 'New York'], ['washington', 'Washington'],
]
</script>

<template>
  <Select class="w-64" default-value="california" placeholder="Select one">
    <Label>State</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.ClearButton />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        <ListBox.Item v-for="[id, name] in states" :id="id" :key="id" :text-value="name">
          {{ name }}<ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
