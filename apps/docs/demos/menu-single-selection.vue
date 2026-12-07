<script setup lang="ts">
import { shallowRef } from 'vue'
import { Label, Menu, type MenuSelection } from '@rysinal/heroui-vue'

const view = shallowRef<MenuSelection>(new Set(['list']))
</script>

<template>
  <div class="w-56 max-w-full space-y-2 text-sm">
    <Menu v-model:selected-keys="view" aria-label="View" disallow-empty-selection selection-mode="single">
      <Menu.Item id="list">
        <Menu.ItemIndicator type="dot" />
        <Label>List</Label>
      </Menu.Item>
      <Menu.Item id="grid">
        <Menu.ItemIndicator type="dot" />
        <Label>Grid</Label>
      </Menu.Item>
    </Menu>
    <output aria-label="Current view" class="block px-2 text-muted">{{ view === 'all' ? 'All' : [...view].join(', ') }}</output>
  </div>
</template>
