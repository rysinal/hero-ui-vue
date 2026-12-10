<template>
  <div class="flex w-full flex-col gap-6 md:flex-row md:items-center md:gap-10">
    <div class="flex w-full max-w-md flex-1 justify-center">
      <ProgressBar
        aria-label="Revenue"
        class="w-full max-w-52"
        :format-options="formats[format]"
        :max-value="max"
        :min-value="min"
        :value="value"
      >
        <Label>Progress</Label>
        <ProgressBar.Output />
        <ProgressBar.Track><ProgressBar.Fill /></ProgressBar.Track>
      </ProgressBar>
    </div>
    <Separator class="md:hidden" />
    <Separator class="hidden md:block" orientation="vertical" />
    <div class="flex w-full max-w-52 flex-col gap-3">
      <span class="text-xs font-medium text-muted">Options</span>
      <NumberField v-model="value" :max-value="max" :min-value="min" variant="secondary">
        <Label>Value</Label>
        <NumberField.Group>
          <NumberField.DecrementButton /><NumberField.Input /><NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
      <NumberField :max-value="max - 1" :min-value="0" :model-value="min" variant="secondary" @change="changeMin">
        <Label>Min Value</Label>
        <NumberField.Group>
          <NumberField.DecrementButton /><NumberField.Input /><NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
      <NumberField :max-value="2000" :min-value="min + 1" :model-value="max" variant="secondary" @change="changeMax">
        <Label>Max Value</Label>
        <NumberField.Group>
          <NumberField.DecrementButton /><NumberField.Input /><NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
      <Select :model-value="format" variant="secondary" @change="changeFormat">
        <Label>Format</Label>
        <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item v-for="option in Object.keys(formats)" :id="option" :key="option" class="capitalize">
              {{ option }} <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Label, ListBox, NumberField, ProgressBar, Select, Separator } from '@rysinal/heroui-vue'

const formats = {
  currency: { style: 'currency', currency: 'USD' },
  percent: { style: 'percent' },
  decimal: { style: 'decimal' },
  unit: { style: 'unit', unit: 'mile' },
} satisfies Record<string, Intl.NumberFormatOptions>
type Format = keyof typeof formats
const value = ref<number | undefined>(750)
const min = ref(0)
const max = ref(1000)
const format = ref<Format>('percent')

function changeMin(next: number | undefined) {
  if (next === undefined) return
  min.value = next
  if (value.value !== undefined && value.value < next) value.value = next
}
function changeMax(next: number | undefined) {
  if (next === undefined) return
  max.value = next
  if (value.value !== undefined && value.value > next) value.value = next
}
function changeFormat(next: unknown) {
  if (typeof next === 'string' && Object.hasOwn(formats, next)) format.value = next as Format
}
</script>
