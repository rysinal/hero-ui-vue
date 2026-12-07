<script setup lang="ts">
import { shallowRef } from 'vue'
import { Button, Label, Menu } from '@rysinal/heroui-vue'

const recent = [
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'notes', label: 'Meeting notes' },
]
const items = shallowRef(recent)
const current = shallowRef('')
</script>

<template>
  <div class="w-56 max-w-full space-y-2 text-sm">
    <Menu :items="items" aria-label="Recent files" @action="current = String($event)">
      <template #item="{ item }">
        <Menu.Item :id="item.id" :value="item"><Label>{{ item.label }}</Label></Menu.Item>
      </template>
      <template #empty><span class="px-2 py-1.5 text-muted">No recent files</span></template>
    </Menu>
    <output v-if="current" aria-label="Recent file" class="block px-2 text-muted">{{ current }}</output>
    <div class="flex flex-wrap gap-2">
      <Button size="sm" variant="secondary" @click="items = []; current = ''">Clear recent</Button>
      <Button size="sm" variant="ghost" @click="items = recent; current = ''">Restore</Button>
    </div>
  </div>
</template>
