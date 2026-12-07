<script setup lang="ts">
import { shallowRef } from 'vue'
import { Autocomplete, Description, EmptyState, Label, ListBox, SearchField, Tag, TagGroup, TagGroupList, TagRemoveButton, useFilter } from '@rysinal/heroui-vue'

const teammates = [
  { id: 'sarah', name: 'Sarah Chen', role: 'Product Design' },
  { id: 'marcus', name: 'Marcus Lee', role: 'Engineering' },
  { id: 'priya', name: 'Priya Patel', role: 'Data Science' },
  { id: 'jordan', name: 'Jordan Kim', role: 'Customer Success' },
  { id: 'alex', name: 'Alex Rivera', role: 'Marketing' },
].map((item) => ({ ...item, label: `${item.name} ${item.role}` }))
const { contains } = useFilter({ sensitivity: 'base' })
const selected = shallowRef<(string | number)[]>([])
const itemClass = 'rounded-lg! data-[focus=true]:bg-[color:var(--color-accent)]/10! data-[selected=true]:bg-[color:var(--color-accent)]/5! dark:data-[focus=true]:bg-[color:var(--color-accent)]/15! dark:data-[selected=true]:bg-[color:var(--color-accent)]/8!'

function remove(key: string | number) {
  selected.value = selected.value.filter((id) => id !== key)
}
</script>

<template>
  <div class="w-full max-w-sm pt-6">
    <Autocomplete :value="selected" class="w-full gap-1.5!" placeholder="Search teammates..." selection-mode="multiple" @change="selected = Array.isArray($event) ? $event : []">
      <Label class="font-medium!">Assignees</Label>
      <Description>People who will be notified when this task updates.</Description>
      <Autocomplete.Trigger class="rounded-xl! border-[color:var(--color-border)]/80! bg-[color:var(--color-surface)]! shadow-sm! ring-1 ring-[color:var(--color-accent)]/5 transition-[box-shadow,border-color] focus-within:border-[color:var(--color-accent)]/25! focus-within:ring-2 focus-within:ring-[color:var(--color-accent)]/15">
        <Autocomplete.Value v-slot="{ defaultChildren, isPlaceholder, state }">
          <template v-if="isPlaceholder">{{ defaultChildren }}</template>
          <TagGroup v-else size="sm" @remove="remove">
            <TagGroupList>
              <Tag v-for="item in teammates.filter(({ id }) => state.selectedKeys.includes(id))" :key="item.id" :value="item.id" class="border border-[color:var(--color-accent)]/15 bg-[color:var(--color-accent)]/8!">
                {{ item.name }}<TagRemoveButton />
              </Tag>
            </TagGroupList>
          </TagGroup>
        </Autocomplete.Value>
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover class="rounded-xl! border border-[color:var(--color-border)]/80 bg-[color:var(--color-surface)]! shadow-xl! ring-1 ring-black/3 dark:ring-white/5">
        <Autocomplete.Filter v-slot="{ inputValue }" :filter="contains">
          <SearchField variant="secondary">
            <SearchField.Group class="border-b border-[color:var(--color-separator)] bg-[color:var(--color-surface-secondary)]/50!">
              <SearchField.SearchIcon />
              <SearchField.Input aria-label="Search by name or role" placeholder="Search by name or role..." />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox>
            <ListBox.Item v-for="item in teammates" :id="item.id" :key="item.id" :class="itemClass" :text-value="item.label">
              <div class="flex flex-col gap-0.5">
                <span class="text-sm font-medium">{{ item.name }}</span>
                <span class="text-xs text-[color:var(--color-muted)]">{{ item.role }}</span>
              </div>
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <EmptyState v-if="!teammates.some(({ label }) => contains(label, inputValue))">No teammates found</EmptyState>
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
  </div>
</template>
