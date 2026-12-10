<template>
  <Dropdown trigger="longPress">
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Long Press</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Item value="new-file" text-value="New file"><Label>New file</Label></Dropdown.Item>
        <Dropdown.Item value="open-file" text-value="Open file"><Label>Open file</Label></Dropdown.Item>
        <Dropdown.Item value="save-file" text-value="Save file"><Label>Save file</Label></Dropdown.Item>
        <Dropdown.Item value="delete-file" text-value="Delete file" variant="danger"><Label>Delete file</Label></Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>

<script setup lang="ts">
import { Button, Dropdown, Label } from '@rysinal/heroui-vue'
</script>
