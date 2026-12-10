<script setup lang="ts">
import { ListBox, Select } from '@rysinal/heroui-vue'
import { type ColorSpace } from './color-data'

const model = defineModel<ColorSpace>({ required: true })
const spaces = ['hsl', 'hsb', 'rgb'] as const

const select = (value: unknown) => {
  const space = spaces.find((option) => option === value)
  if (space) model.value = space
}
</script>

<template>
  <Select :value="model" variant="secondary" @change="select">
    <Select.Trigger aria-label="Color space">
      <Select.Value class="uppercase" />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        <ListBox.Item v-for="space in spaces" :key="space" :text-value="space" :value="space" class="uppercase">
          {{ space }}
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
