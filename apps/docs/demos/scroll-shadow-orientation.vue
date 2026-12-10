<template>
  <div class="w-full sm:max-w-sm">
    <div class="mb-8 w-full">
      <h4 class="mb-2 text-sm font-semibold">Vertical</h4>
      <Card class="w-full overflow-hidden p-2">
        <ScrollShadow class="max-h-56 p-2">
          <div class="space-y-4">
            <p v-for="i in 10" :key="i" class="text-base leading-7">{{ paragraph }}</p>
          </div>
        </ScrollShadow>
      </Card>
    </div>
    <div class="w-full">
      <h4 class="mb-2 text-sm font-semibold">Horizontal</h4>
      <Card class="w-full overflow-hidden p-2">
        <ScrollShadow class="p-2" orientation="horizontal">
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
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Card, ScrollShadow } from '@rysinal/heroui-vue'

const paragraph = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam. Morbi accumsan cursus enim, sed ultricies sapien.'

const images = [
  'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/robot1.jpeg',
  'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/avocado.jpeg',
  'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/oranges.jpeg',
]
</script>
