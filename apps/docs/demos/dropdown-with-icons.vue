<template>
  <Dropdown>
    <Dropdown.Trigger><Button aria-label="Menu" variant="secondary">Actions</Button></Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item v-for="action in actions" :key="action.id" :value="action.id" :text-value="action.label" :variant="action.variant">
          <component :is="action.icon" aria-hidden="true" class="size-4 shrink-0" :class="action.shift ? 'text-danger' : 'text-muted'" />
          <Label>{{ action.label }}</Label>
          <Kbd class="ms-auto" slot="keyboard" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Abbr v-if="action.shift" key-value="shift" />
            <Kbd.Content>{{ action.key }}</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>

<script setup lang="ts">
import { FolderOpen, Save, SquarePlus, Trash2 } from '@lucide/vue'
import { Button, Dropdown, Kbd, Label } from '@rysinal/heroui-vue'

const actions = [
  { id: 'new-file', label: 'New file', icon: SquarePlus, key: 'N', shift: false, variant: 'default' },
  { id: 'open-file', label: 'Open file', icon: FolderOpen, key: 'O', shift: false, variant: 'default' },
  { id: 'save-file', label: 'Save file', icon: Save, key: 'S', shift: false, variant: 'default' },
  { id: 'delete-file', label: 'Delete file', icon: Trash2, key: 'D', shift: true, variant: 'danger' },
] as const
</script>
