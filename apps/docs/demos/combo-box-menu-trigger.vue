<template>
  <div class="flex flex-col gap-8">
    <div v-for="example in examples" :key="example.mode" class="flex min-w-0 flex-col gap-2">
      <p class="m-0! text-sm font-medium text-[color:var(--color-muted)]">{{ example.title }}</p>
      <ComboBox class="w-64 max-w-full" :menu-trigger="example.mode">
        <Label>Favorite Animal</Label>
        <ComboBox.InputGroup>
          <Input placeholder="Search animals..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Popover>
          <ListBox>
            <ListBoxItem v-for="animal in animals" :key="animal.id" :text-value="animal.name" :value="animal.id">
              {{ animal.name }}
              <ListBoxItemIndicator />
            </ListBoxItem>
          </ListBox>
        </ComboBox.Popover>
        <Description>{{ example.description }}</Description>
      </ComboBox>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ComboBox, Description, Input, Label, ListBox, ListBoxItem, ListBoxItemIndicator } from '@rysinal/heroui-vue'
import { animals } from './combo-box-data'

const examples = [
  { mode: 'focus', title: 'Focus (default)', description: 'Popover opens when the input is focused' },
  { mode: 'input', title: 'Input', description: 'Popover opens when the user edits the input text' },
  { mode: 'manual', title: 'Manual', description: 'Popover only opens when the trigger button is pressed or arrow keys are used' },
] as const
</script>
