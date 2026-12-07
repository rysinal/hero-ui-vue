<script setup lang="ts">
import { Label, ListBox, Select } from '@rysinal/heroui-vue'

const fields = [
  {
    label: 'State', value: 'California', mode: 'single', placeholder: 'Select one',
    options: ['Florida', 'Delaware', 'California', 'Texas', 'New York', 'Washington'],
  },
  {
    label: 'Countries to Visit', value: ['Argentina', 'Japan', 'France'], mode: 'multiple', placeholder: 'Select countries',
    options: ['Argentina', 'Venezuela', 'Japan', 'France', 'Italy', 'Spain'],
  },
] as const
</script>

<template>
  <div class="flex min-w-0 flex-col gap-4">
    <Select
      v-for="field in fields"
      :key="field.label"
      class="w-64 max-w-full"
      :default-value="typeof field.value === 'string' ? field.value : [...field.value]"
      :placeholder="field.placeholder"
      :selection-mode="field.mode"
      is-disabled
    >
      <Label>{{ field.label }}</Label>
      <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item v-for="option in field.options" :id="option" :key="option" :text-value="option">
            {{ option }}<ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
  </div>
</template>
