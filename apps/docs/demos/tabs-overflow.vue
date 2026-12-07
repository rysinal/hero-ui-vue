<script setup lang="ts">
import { Tabs } from '@rysinal/heroui-vue'

const labels = ['Overview', 'Analytics', 'Reports', 'Performance', 'Engagement', 'Audience', 'Acquisition', 'Retention', 'Settings']
</script>

<template>
  <div class="w-[400px] max-w-full">
    <Tabs>
      <Tabs.ListContainer>
        <Tabs.List aria-label="Overflow options">
          <Tabs.Tab v-for="label in labels" :key="label" :value="label.toLowerCase()">
            {{ label }}<Tabs.Indicator />
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.ListContainer>
      <Tabs.Panel v-for="label in labels" :key="label" :value="label.toLowerCase()" class="pt-4!">
        <p>{{ label }} panel content.</p>
      </Tabs.Panel>
    </Tabs>
  </div>
</template>
