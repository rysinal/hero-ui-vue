<script setup lang="ts">
import { shallowRef } from 'vue'
import { Plus } from '@lucide/vue'
import { Label, Menu, type MenuSelection } from '@rysinal/heroui-vue'

const visible = shallowRef<MenuSelection>(new Set(['status']))
</script>

<template>
  <div class="w-56 max-w-full space-y-2 text-sm">
    <Menu v-model:selected-keys="visible" :disabled-keys="['owner']" aria-label="Visible fields" selection-mode="multiple">
      <Menu.Item id="status">
        <Menu.ItemIndicator />
        <Label>Status</Label>
      </Menu.Item>
      <Menu.Item id="owner">
        <Menu.ItemIndicator />
        <Label>Owner</Label>
      </Menu.Item>
      <Menu.Item id="due-date">
        <Menu.ItemIndicator v-slot="{ isSelected }">
          <Plus v-if="isSelected" class="size-3 text-accent" />
        </Menu.ItemIndicator>
        <Label>Due date</Label>
      </Menu.Item>
    </Menu>
    <output aria-label="Visible selection" class="block px-2 text-muted">
      {{ visible === 'all' ? 'All' : [...visible].join(', ') || 'None' }}
    </output>
  </div>
</template>
