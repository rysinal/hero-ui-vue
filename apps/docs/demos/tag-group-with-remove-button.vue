<template>
  <div class="flex w-full max-w-md flex-col gap-8">
    <TagGroup
      v-for="group in groups"
      :key="group.label"
      :label="group.label"
      selection-mode="single"
      @remove="(key) => group.tags = group.tags.filter((tag) => tag.id !== key)"
    >
      <TagGroup.List>
        <Tag v-for="tag in group.tags" :key="tag.id" :value="tag.id" :text-value="tag.label">
          {{ tag.label }}
          <Tag.RemoveButton>
            <CircleX v-if="group.customIcon" :size="14" />
          </Tag.RemoveButton>
        </Tag>
        <EmptyState v-if="group.tags.length === 0" class="p-1">{{ group.empty }}</EmptyState>
      </TagGroup.List>
      <Description>{{ group.description }}</Description>
    </TagGroup>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CircleX } from '@lucide/vue'
import { Description, EmptyState, Tag, TagGroup } from '@rysinal/heroui-vue'

const groups = ref([
  {
    label: 'Default Remove Button',
    description: 'Click the X to remove tags',
    empty: 'No categories found',
    customIcon: false,
    tags: [
      { id: 'news', label: 'News' }, { id: 'travel', label: 'Travel' },
      { id: 'gaming', label: 'Gaming' }, { id: 'shopping', label: 'Shopping' },
    ],
  },
  {
    label: 'Custom Remove Button',
    description: 'Custom remove button with icon',
    empty: 'No frameworks found',
    customIcon: true,
    tags: [
      { id: 'react', label: 'React' }, { id: 'vue', label: 'Vue' },
      { id: 'angular', label: 'Angular' }, { id: 'svelte', label: 'Svelte' },
    ],
  },
])
</script>
