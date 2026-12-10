<template>
  <div class="flex w-full max-w-sm flex-col items-center justify-center gap-4">
    <p class="text-sm text-muted">Dropdown is: <strong>{{ isOpen ? 'open' : 'closed' }}</strong></p>
    <Dropdown v-model:is-open="isOpen">
      <Dropdown.Trigger>
        <Button aria-label="Menu" variant="secondary">Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <Dropdown.Menu>
          <Dropdown.Item v-for="action in actions" :key="action.id" :value="action.id" :text-value="action.label" :variant="action.variant">
            <Label>{{ action.label }}</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import { Button, Dropdown, Label } from '@rysinal/heroui-vue'

const isOpen = shallowRef(false)
const actions = [
  { id: 'new-file', label: 'New file', variant: 'default' },
  { id: 'open-file', label: 'Open file', variant: 'default' },
  { id: 'save-file', label: 'Save file', variant: 'default' },
  { id: 'delete-file', label: 'Delete file', variant: 'danger' },
] as const
</script>
