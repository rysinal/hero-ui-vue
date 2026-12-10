<template>
  <TagGroup v-model:selected-keys="selectedKeys" label="Amenities" selection-mode="multiple" :is-invalid="isInvalid">
    <TagGroup.List>
      <Tag value="laundry">Laundry</Tag>
      <Tag value="fitness">Fitness center</Tag>
      <Tag value="parking">Parking</Tag>
      <Tag value="pool">Swimming pool</Tag>
      <Tag value="breakfast">Breakfast</Tag>
    </TagGroup.List>
    <Description>{{ isInvalid ? 'Select at least one category' : `Selected: ${selectedKeys.join(', ')}` }}</Description>
    <ErrorMessage>{{ isInvalid ? 'Please select at least one category' : '' }}</ErrorMessage>
  </TagGroup>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Description, ErrorMessage, Tag, TagGroup } from '@rysinal/heroui-vue'

const selectedKeys = ref<Array<string | number>>([])
const isInvalid = computed(() => selectedKeys.value.length === 0)
</script>
