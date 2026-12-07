<script setup lang="ts">
import { ComboBox, Input, Label, ListBox } from '@rysinal/heroui-vue'
import { animals } from './combo-box-data'
</script>

<template>
  <ComboBox class="w-64" default-selected-key="cat" is-read-only>
    <Label>Favorite Animal</Label>
    <ComboBox.InputGroup>
      <Input placeholder="Search animals..." />
      <ComboBox.Trigger />
    </ComboBox.InputGroup>
    <ComboBox.Popover>
      <ListBox>
        <ListBox.Item v-for="animal in animals" :id="animal.id" :key="animal.id" :text-value="animal.name">
          {{ animal.name }}<ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>
    </ComboBox.Popover>
  </ComboBox>
</template>
