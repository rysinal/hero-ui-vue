<template>
  <div class="flex w-full max-w-sm flex-col items-center justify-center gap-4">
    <p class="text-sm text-muted">Selected: {{ selected.length ? selected.join(', ') : 'None' }}</p>
    <Dropdown>
      <Dropdown.Trigger>
        <Button aria-label="Menu" variant="secondary">Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <Dropdown.Menu v-model:selected-keys="selected" selection-mode="multiple">
          <Dropdown.Item v-for="style in styles" :key="style" :value="style.toLowerCase()" :text-value="style">
            <Label>{{ style }}</Label>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Dropdown, Label } from '@rysinal/heroui-vue'

const styles = ['Bold', 'Italic', 'Underline']
const selected = ref<Array<string | number>>(['bold'])
</script>
