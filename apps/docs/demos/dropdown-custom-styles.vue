<template>
  <Dropdown>
    <Dropdown.Trigger><Button variant="secondary">Actions</Button></Dropdown.Trigger>
    <Dropdown.Popover class="rounded-xl! border border-border/80 bg-surface! p-1! shadow-sm!">
      <Dropdown.Menu>
        <Dropdown.Item
          v-for="action in actions"
          :key="action.value"
          :class="action.value === 'delete' ? danger : item"
          :text-value="action.label"
          :value="action.value"
          :variant="action.value === 'delete' ? 'danger' : undefined"
        >
          <Label>{{ action.label }}</Label>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>

<script setup lang="ts">
import { Button, Dropdown, Label } from '@rysinal/heroui-vue'

const actions = [
  { value: 'rename', label: 'Rename' },
  { value: 'duplicate', label: 'Duplicate' },
  { value: 'delete', label: 'Delete' },
]
const item = 'rounded-lg! data-highlighted:bg-default!'
const danger = 'rounded-lg! data-highlighted:bg-danger-soft!'
</script>
