<template>
  <div class="flex w-[256px] flex-col gap-2">
    <ComboBox v-model="selected">
      <Label>Animal (controlled)</Label>
      <ComboBox.InputGroup>
        <Input placeholder="Search animals..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Popover>
        <ListBox>
          <ListBoxItem v-for="animal in petOptions" :key="animal.id" :text-value="animal.name" :value="animal.id">
            {{ animal.name }}
            <ListBoxItemIndicator />
          </ListBoxItem>
        </ListBox>
      </ComboBox.Popover>
    </ComboBox>
    <p class="text-sm text-muted">Selected: {{ selectedName ?? 'None' }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ComboBox, Input, Label, ListBox, ListBoxItem, ListBoxItemIndicator } from '@rysinal/heroui-vue'
import { petOptions } from './combo-box-data'

const selected = ref<string | number | null>('cat')
const selectedName = computed(() => petOptions.find((option) => option.id === selected.value)?.name)
</script>
