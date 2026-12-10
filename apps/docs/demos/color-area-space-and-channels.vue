<template>
  <div class="flex flex-col items-center gap-6">
    <div class="flex flex-wrap justify-center gap-4">
      <div class="w-32">
        <Label>Color Space</Label>
        <ColorSpaceSelect :model-value="space" @update:model-value="changeSpace" />
      </div>
      <Select
        v-for="axis in axisNames"
        :key="axis"
        :value="axes[axis]"
        class="w-36"
        @change="changeAxis(axis, $event)"
      >
        <Label>{{ axis.toUpperCase() }} Channel</Label>
        <Select.Trigger>
          <Select.Value class="capitalize" />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item v-for="channel in optionsFor(axis)" :key="channel" :text-value="channel" :value="channel" class="capitalize">
              {{ channel }}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
    <ColorArea v-model="color" :color-space="space" :x-channel="axes.x" :y-channel="axes.y" aria-label="Color area">
      <ColorArea.Thumb />
    </ColorArea>
    <div class="flex items-center gap-3">
      <ColorSwatch :color="color" shape="square" />
      <code class="rounded bg-default/50 px-2 py-1 text-sm">{{ color.toString(space) }}</code>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, shallowRef } from 'vue'
import { ColorArea, ColorSwatch, Label, ListBox, Select, parseColor, type ColorChannel } from '@rysinal/heroui-vue'
import ColorSpaceSelect from './ColorSpaceSelect.vue'
import { channelsBySpace, type ColorSpace } from './color-data'

const space = ref<ColorSpace>('hsb')
const color = shallowRef(parseColor('hsb(219, 58%, 93%)'))
const axisNames = ['x', 'y'] as const
const axes = reactive<{ x: ColorChannel; y: ColorChannel }>({ x: 'saturation', y: 'brightness' })

const changeSpace = (next: ColorSpace) => {
  space.value = next
  color.value = color.value.toFormat(next)
  axes.x = next === 'rgb' ? 'blue' : 'saturation'
  axes.y = next === 'rgb' ? 'green' : next === 'hsl' ? 'lightness' : 'brightness'
}

const optionsFor = (axis: 'x' | 'y') => channelsBySpace[space.value].filter(
  (channel) => channel !== axes[axis === 'x' ? 'y' : 'x'],
)
const changeAxis = (axis: 'x' | 'y', value: unknown) => {
  const channel = optionsFor(axis).find((option) => option === value)
  if (channel) axes[axis] = channel
}
</script>
