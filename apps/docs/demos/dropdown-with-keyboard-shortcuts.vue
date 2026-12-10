<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Actions</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item v-for="entry in entries" :key="entry.value" :value="entry.value" :text-value="entry.label" :variant="entry.shift ? 'danger' : 'default'">
          <Label>{{ entry.label }}</Label>
          <Kbd class="ms-auto" slot="keyboard" variant="light">
            <Kbd.Abbr key-value="command" />
            <Kbd.Abbr v-if="entry.shift" key-value="shift" />
            <Kbd.Content>{{ entry.key }}</Kbd.Content>
          </Kbd>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>

<script setup lang="ts">
import { Button, Dropdown, Kbd, Label } from '@rysinal/heroui-vue'

const entries = [
  { key: 'N', label: 'New', value: 'new' },
  { key: 'O', label: 'Open', value: 'open' },
  { key: 'S', label: 'Save', value: 'save' },
  { key: 'D', label: 'Delete', value: 'delete', shift: true },
]
</script>
