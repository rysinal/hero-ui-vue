<template>
  <TagGroup
    v-model:selected-keys="selected"
    class="w-full max-w-xs gap-1.5"
    label="Topics"
    selection-mode="multiple"
    :is-invalid="!selected.length"
  >
    <TagGroup.List>
      <Tag value="api">API</Tag>
      <Tag value="design">Design</Tag>
      <Tag value="docs">Docs</Tag>
    </TagGroup.List>
    <Description>Pick at least one topic</Description>
    <ErrorMessage class="font-medium text-danger">{{ selected.length ? '' : 'Choose at least one topic' }}</ErrorMessage>
  </TagGroup>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Description, ErrorMessage, Tag, TagGroup } from '@rysinal/heroui-vue'

const selected = ref<(string | number)[]>([])
</script>
