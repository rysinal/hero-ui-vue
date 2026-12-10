<template>
  <div class="flex w-full flex-wrap justify-center gap-4">
    <div v-for="mode in modes" :key="mode.value" class="flex w-[260px] max-w-full flex-col gap-2">
      <h3 class="px-1 text-sm font-semibold text-muted">{{ mode.label }}</h3>
      <Surface class="overflow-hidden rounded-3xl py-2 pe-2 shadow-surface" :data-scrollbar="mode.value">
        <div class="h-52 scrollbar overflow-y-auto p-1">
          <ListBox :aria-label="`${mode.label} animals`" selection-mode="single">
            <ListBox.Item
              v-for="animal in animals"
              :id="`${mode.value}-${animal.toLowerCase()}`"
              :key="animal"
              class="text-sm leading-5 font-medium"
              :text-value="animal"
            >
              {{ animal }}
            </ListBox.Item>
          </ListBox>
        </div>
      </Surface>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ListBox, Surface } from '@rysinal/heroui-vue'

const modes = [
  { label: 'HeroUI thin', value: 'thin' },
  { label: 'Browser default', value: 'default' },
  { label: 'Hidden', value: 'none' },
]

const animals = [
  'Aardvark', 'Alpaca', 'Antelope', 'Bear', 'Cat', 'Dog', 'Fox', 'Giraffe', 'Kangaroo',
  'Koala', 'Lemur', 'Otter', 'Panda', 'Penguin', 'Rabbit', 'Snake', 'Turtle', 'Wombat', 'Zebra',
]
</script>
