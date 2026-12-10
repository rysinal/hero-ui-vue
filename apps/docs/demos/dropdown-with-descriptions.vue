<template>
  <Dropdown>
    <Dropdown.Trigger><Button aria-label="Menu" variant="secondary">Actions</Button></Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item v-for="action in actions" :key="action.id" :value="action.id" :text-value="action.label" :variant="action.variant">
          <div class="flex h-8 items-start justify-center pt-px">
            <component :is="action.icon" aria-hidden="true" class="size-4 shrink-0" :class="action.shift ? 'text-danger' : 'text-muted'" />
          </div>
          <div class="flex flex-col">
            <Label>{{ action.label }}</Label>
            <Description>{{ action.description }}</Description>
          </div>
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
import { Button, Description, Dropdown, Kbd, Label } from '@rysinal/heroui-vue'

const actions = [
  { id: 'new-file', label: 'New file', description: 'Create a new file', icon: SquarePlus, key: 'N', shift: false, variant: 'default' },
  { id: 'open-file', label: 'Open file', description: 'Open an existing file', icon: FolderOpen, key: 'O', shift: false, variant: 'default' },
  { id: 'save-file', label: 'Save file', description: 'Save the current file', icon: Save, key: 'S', shift: false, variant: 'default' },
  { id: 'delete-file', label: 'Delete file', description: 'Move to trash', icon: Trash2, key: 'D', shift: true, variant: 'danger' },
] as const
</script>
