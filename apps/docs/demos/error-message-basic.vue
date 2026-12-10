<template>
  <TagGroup
    v-model:selected-keys="selectedKeys"
    label="Required Categories"
    selection-mode="multiple"
    :is-invalid="isInvalid"
  >
    <TagGroup.List>
      <Tag value="news">News</Tag>
      <Tag value="travel">Travel</Tag>
      <Tag value="gaming">Gaming</Tag>
      <Tag value="shopping">Shopping</Tag>
    </TagGroup.List>
    <Description>Select at least one category</Description>
    <ErrorMessage>{{ isInvalid ? 'Please select at least one category' : '' }}</ErrorMessage>
  </TagGroup>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Description, ErrorMessage, Tag, TagGroup } from '@rysinal/heroui-vue'

const selectedKeys = ref<Array<string | number>>([])
const isInvalid = computed(() => selectedKeys.value.length === 0)
</script>
