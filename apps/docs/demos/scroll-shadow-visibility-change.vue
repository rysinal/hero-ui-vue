<template>
  <div class="w-full sm:max-w-sm">
    <div class="mb-8 flex flex-col gap-2">
      <div class="rounded bg-default p-4">
        <p class="m-0 text-sm font-semibold">Vertical Shadow State: {{ verticalState }}</p>
      </div>
      <ScrollShadow class="max-h-[240px] p-4" @visibility-change="verticalState = $event">
        <div class="space-y-4">
          <p v-for="i in 10" :key="i" class="text-base leading-7">{{ paragraph }}</p>
        </div>
      </ScrollShadow>
    </div>
    <div class="flex flex-col gap-2">
      <div class="rounded bg-default p-4">
        <p class="m-0 text-sm font-semibold">Horizontal Shadow State: {{ horizontalState }}</p>
      </div>
      <ScrollShadow class="p-4" orientation="horizontal" @visibility-change="horizontalState = $event">
        <div class="flex flex-row gap-4">
          <Card v-for="i in 10" :key="i" class="min-w-[200px] flex-row gap-3 p-1" variant="transparent">
            <img
              :src="images[(i - 1) % images.length]"
              alt="Lorem Card"
              class="aspect-square size-16 shrink-0 rounded-xl object-cover select-none sm:size-20"
              loading="lazy"
            />
            <div class="flex flex-1 flex-col justify-center gap-1">
              <Card.Title class="text-sm">Bridging the Future</Card.Title>
              <Card.Description class="text-xs!">Today, 6:30 PM</Card.Description>
            </div>
          </Card>
        </div>
      </ScrollShadow>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Card, ScrollShadow } from '@rysinal/heroui-vue'

const verticalState = ref('none')
const horizontalState = ref('none')

const paragraph = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam. Morbi accumsan cursus enim, sed ultricies sapien.'

const images = [
  'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/robot1.jpeg',
  'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/avocado.jpeg',
  'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/oranges.jpeg',
]
</script>
