<template>
  <div class="flex w-full max-w-xs flex-col gap-1.5">
    <TagGroup v-model:selected-keys="selected" label="Topics" selection-mode="multiple">
      <Tag value="api">API</Tag>
      <Tag value="design">Design</Tag>
      <Tag value="docs">Docs</Tag>
    </TagGroup>
    <Description>Pick at least one topic</Description>
    <ErrorMessage v-if="!selected.length" class="font-medium text-danger">Choose at least one topic</ErrorMessage>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Description, ErrorMessage, Tag, TagGroup } from '@rysinal/heroui-vue'

const selected = ref<(string | number)[]>([])
</script>
